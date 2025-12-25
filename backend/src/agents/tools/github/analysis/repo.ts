// Schemas for AI Analysis using Worker AI

import path from "node:path"
import fs from "node:fs"
import { getFileTree } from "../git"
import { queryWorkerAIStructured, generateEmbedding } from "../../../../ai/providers/worker-ai"
import { Env } from "../../../../types"
import { createPrisma } from "../../../../lib/prisma"
import { addAnalyzerRun, addDetection, addProject, addRepoInstruction } from "./templates"
import { RepoStructureSchema, CodeAnalysisSchema, AgentsMdSchema } from "./types"

// Main Analysis Function

export async function analyzeRepo(repoPath: string, repoUrl: string, env: Env) {
    console.log(`Starting analysis for ${repoPath}...`)

    const prisma = createPrisma(env.DB)

    // 1. Get File Tree
    const tree = await getFileTree(repoPath)

    // 2. Identify Structure (Worker AI)
    console.log("Identifying structure...")
    const structure = await queryWorkerAIStructured(
        env,
        `Analyze this file tree and identify where the main demo or sample application code lives.
        We are looking for Cloudflare Workers/Pages projects.
        Tree:\n${tree.substring(0, 15000)} // Truncate if too large`,
        RepoStructureSchema,
        "You are a repository structure analyzer."
    ) as any

    console.log("Structure identified:", structure)

    // 3. Create Project Entry
    const projectId = await addProject(prisma, {
        name: path.basename(repoPath),
        repo_url: repoUrl,
        root_dir: structure.demo_path || ".",
        frontend_type: "detecting...",
        ai_summary: "Initial scan pending..."
    })

    const runId = await addAnalyzerRun(prisma, {
        project_id: projectId,
        status: "running",
        started_at: new Date().toISOString(),
        model_name: "@cf/meta/llama-3.3-70b-instruct-fp8-fast"
    })

    // 4. Target Folders Analysis
    const targetDir = path.join(repoPath, structure.demo_path || ".")

    // -- Read Key Config Files --
    const packageJsonPath = path.join(targetDir, "package.json")
    const wranglerPath = [path.join(targetDir, "wrangler.toml"), path.join(targetDir, "wrangler.jsonc")].find(p => fs.existsSync(p))
    const agentsMdPath = path.join(repoPath, "AGENTS.md") // Usually at root?

    let contextFiles = ""
    if (fs.existsSync(packageJsonPath)) contextFiles += `\npackage.json:\n${fs.readFileSync(packageJsonPath, "utf-8")}`
    if (wranglerPath) contextFiles += `\nwrangler config:\n${fs.readFileSync(wranglerPath, "utf-8")}`

    // 5. Deep Analysis (Worker AI)

    console.log("Running deep analysis on configuration and structure...")
    const analysis = await queryWorkerAIStructured(
        env,
        `Analyze the following configuration files and summary.
        Extract bindings, frameworks, and summary.
        Structure:\n${JSON.stringify(structure, null, 2)}
        Files:\n${contextFiles}`,
        CodeAnalysisSchema,
        "You are a Cloudflare backend analyzer."
    ) as any

    // 6. Save Findings
    const { updateProject } = await import("./templates")
    await updateProject(prisma, projectId, {
        ai_summary: analysis.summary,
        ai_tags_json: analysis.tags,
        frontend_type: analysis.frontend_meta?.type || "unknown",
        css_tooling: analysis.frontend_meta?.css || "unknown",
        build_tool: analysis.frontend_meta?.build_tool || "unknown"
    })

    // Save Bindings as Detections
    for (const b of (analysis.bindings || [])) {
        await addDetection(prisma, runId, `binding:${b.type}`, b.name, 1.0)
    }

    for (const f of (analysis.frameworks || [])) {
        await addDetection(prisma, runId, "framework", f, 1.0)
    }

    if (analysis.wrangler_types_handling) {
        await addDetection(prisma, runId, "wrangler_types", analysis.wrangler_types_handling, 1.0)
    }

    if (analysis.ci_cd_tips) {
        await addDetection(prisma, runId, "ci_cd_tips", analysis.ci_cd_tips, 1.0)
    }

    // 7. Extract AGENTS.md
    let agentsAnalysis: any = null;
    if (fs.existsSync(agentsMdPath)) {
        console.log("Analyzing AGENTS.md...")
        const agentsContent = fs.readFileSync(agentsMdPath, "utf-8")
        agentsAnalysis = await queryWorkerAIStructured(
            env,
            `Extract instructions from this AGENTS.md file. Only extract items relevant for general Cloudflare development.
            Content:\n${agentsContent}`,
            AgentsMdSchema,
            "You are an instruction extractor."
        ) as any

        if (agentsAnalysis.has_agents_md) {
            for (const instr of agentsAnalysis.instructions) {
                await addRepoInstruction(prisma, projectId, instr.content, "AGENTS.md", instr.category || "general")
                console.log(`Extracted instruction: ${instr.title}`)
            }
        }
    }

    // 8. Vectorize Findings
    console.log("Vectorizing analysis results...")
    try {
        const { insertVectors } = await import("../../search/index")

        const indexName = (env as any).CLOUDFLARE_VECTORIZE_GH_TEMPLATES_INDEX_NAME
        const vectors = []

        // A. Vectorize Project Summary
        if (analysis.summary) {
            const projectEmbedding = await generateEmbedding(
                env,
                `Project: ${path.basename(repoPath)}\nSummary: ${analysis.summary}\nTags: ${(analysis.tags || []).join(", ")}`,
            )

            vectors.push({
                id: `proj_${projectId}`,
                values: projectEmbedding,
                metadata: {
                    kind: "project",
                    project_id: projectId,
                    name: path.basename(repoPath),
                    repo_url: repoUrl,
                    summary: analysis.summary,
                    tags: JSON.stringify(analysis.tags || [])
                }
            })
        }

        // B. Vectorize Instructions (AGENTS.md)
        if (fs.existsSync(agentsMdPath) && (agentsAnalysis as any)?.has_agents_md) {
            const instructions = (agentsAnalysis as any).instructions || []
            for (const [i, instr] of instructions.entries()) {
                const text = `Instruction: ${instr.title}\nCategory: ${instr.category}\nContent: ${instr.content}`
                const emb = await generateEmbedding(env, text)

                vectors.push({
                    id: `instr_${projectId}_${i}`,
                    values: emb,
                    metadata: {
                        kind: "instruction",
                        project_id: projectId,
                        title: instr.title,
                        category: instr.category || "general",
                        content_snippet: instr.content.substring(0, 200)
                    }
                })
            }
        }

        if (vectors.length > 0) {
            await insertVectors(indexName, vectors, env)
            console.log(`Indexed ${vectors.length} vectors into ${indexName}.`)
        } else {
            console.log("No content to vectorize.")
        }

    } catch (e: any) {
        console.error("Vectorization failed:", e.message)
        console.warn("Continuing without vector indexing. Ensure CLOUDFLARE_VECTORIZE_GH_TEMPLATES_INDEX_NAME is set.")
    }

    console.log("Analysis complete.")
    // Mark run finished... (need updateRun helper)
}
