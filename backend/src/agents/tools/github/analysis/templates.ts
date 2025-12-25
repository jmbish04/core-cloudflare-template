import { PrismaClient } from '../../../../generated/prisma';
import { v4 as uuidv4 } from "uuid"

// --- Tables ---

export async function createTemplateTables() {
    // Managed by Prisma Migrations
    return;
}

// --- Projects ---

export async function addProject(prisma: PrismaClient, data: any) {
    const id = uuidv4()

    await prisma.templateProject.create({
        data: {
            id,
            name: data.name,
            repo_url: data.repo_url,
            repo_full_name: data.repo_full_name,
            root_dir: data.root_dir,
            frontend_type: data.frontend_type,
            css_tooling: data.css_tooling,
            build_tool: data.build_tool,
            ai_summary: data.ai_summary,
            ai_tags_json: data.ai_tags_json ? JSON.stringify(data.ai_tags_json) : undefined,
            updated_at: new Date()
        }
    })
    return id
}

export async function updateProject(prisma: PrismaClient, id: string, data: any) {
    await prisma.templateProject.update({
        where: { id },
        data: {
            ai_summary: data.ai_summary,
            ai_tags_json: data.ai_tags_json ? JSON.stringify(data.ai_tags_json) : undefined,
            frontend_type: data.frontend_type,
            css_tooling: data.css_tooling,
            build_tool: data.build_tool,
            updated_at: new Date()
        }
    })
}

export async function listProjects(prisma: PrismaClient) {
    return prisma.templateProject.findMany({
        orderBy: { updated_at: 'desc' }
    })
}

// --- Analyzer Runs ---

export async function addAnalyzerRun(prisma: PrismaClient, data: any) {
    const id = uuidv4()
    await prisma.analyzerRun.create({
        data: {
            id,
            project_id: data.project_id,
            status: data.status,
            model_name: data.model_name,
            started_at: data.started_at ? new Date(data.started_at) : new Date(),
        }
    })
    return id
}

export async function updateAnalyzerRun(prisma: PrismaClient, id: string, data: any) {
    const updateData: any = {
        status: data.status
    }

    if (data.status === 'completed') {
        updateData.completed_at = new Date()
    }

    await prisma.analyzerRun.update({
        where: { id },
        data: updateData
    })
}

// --- Detections ---

export async function addDetection(prisma: PrismaClient, runId: string, type: string, name: string, confidence: number) {
    await prisma.detection.create({
        data: {
            run_id: runId,
            type,
            name,
            confidence
        }
    })
}

// --- Instructions ---

export async function addRepoInstruction(prisma: PrismaClient, projectId: string, content: string, source: string, category: string, title?: string) {
    await prisma.repoInstruction.create({
        data: {
            project_id: projectId,
            content,
            source_file: source,
            category,
            title: title || "Untitled",
            created_at: new Date()
        }
    })
}

// --- Retrieval ---

export async function findProjectByUrl(prisma: PrismaClient, repoUrl: string) {
    return prisma.templateProject.findFirst({
        where: { repo_url: repoUrl }
    })
}

export async function getProjectInstructions(prisma: PrismaClient, projectId: string) {
    return prisma.repoInstruction.findMany({
        where: { project_id: projectId }
    })
}
