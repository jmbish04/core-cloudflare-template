import { spawn } from "node:child_process"
import path from "node:path"
import fs from "node:fs"

export async function cloneRepo(repoUrl: string, targetDir: string): Promise<void> {
    // Ensure parent dir exists
    const parentDir = path.dirname(targetDir)
    if (!fs.existsSync(parentDir)) {
        fs.mkdirSync(parentDir, { recursive: true })
    }

    if (fs.existsSync(targetDir)) {
        console.log(`Cleaning existing directory ${targetDir}...`)
        fs.rmSync(targetDir, { recursive: true, force: true })
    }

    console.log(`Cloning ${repoUrl} into ${targetDir}...`)

    // Attempt 1: Regular git clone (public or system ssh)
    try {
        await new Promise<void>((resolve, reject) => {
            const child = spawn("git", ["clone", repoUrl, targetDir], { stdio: "inherit" })
            child.on("close", (code) => {
                if (code === 0) resolve()
                else reject(new Error(`git clone failed with code ${code}`))
            })
            child.on("error", reject)
        })
        return
    } catch (error) {
        console.log("Standard clone failed. Attempting with Octokit/Token authentication...")
    }

    // Attempt 2: Auth with Token
    const { loadConfig } = await import("../../../config")
    const config = loadConfig()
    const token = config.github_personal_access_token

    if (!token) {
        throw new Error("Standard clone failed and GITHUB_PERSONAL_ACCESS_TOKEN not found for fallback.")
    }

    let authUrl = repoUrl
    if (repoUrl.startsWith("https://github.com/")) {
        authUrl = repoUrl.replace("https://github.com/", `https://oauth2:${token}@github.com/`)
        if (!authUrl.endsWith(".git")) authUrl += ".git"
    }

    return new Promise((resolve, reject) => {
        const child = spawn("git", ["clone", authUrl, targetDir], {
            stdio: "inherit"
        })

        child.on("close", (code) => {
            if (code === 0) resolve()
            else reject(new Error(`Authorized git clone failed with code ${code}`))
        })

        child.on("error", (err) => reject(err))
    })
}

export async function getFileTree(dir: string): Promise<string> {
    // Use `tree` command if available, or `find`.
    // Or just node fs recursion. Node is safer across platforms if `tree` isn't installed.
    // User requested "running a targeted `cli tree` command".
    // I'll try `tree` first, fall back to recursive list.

    return new Promise((resolve, reject) => {
        // Limit depth to avoid massive output? 3-4 levels is usually good for overview.
        const child = spawn("tree", ["-L", "4", "-I", "node_modules|.git|dist|.wrangler", dir], {
            // stdio: 'pipe'
        })

        let output = ""
        child.stdout?.on('data', d => output += d.toString())

        child.on("error", () => {
            // Fallback if tree missing
            resolve(naiveTree(dir))
        })

        child.on("close", (code) => {
            if (code === 0) resolve(output)
            else resolve(naiveTree(dir)) // Fallback on error
        })
    })
}

function naiveTree(dir: string, prefix = ""): string {
    let output = ""
    try {
        const files = fs.readdirSync(dir)
        files.forEach((file, index) => {
            if (file === 'node_modules' || file === '.git' || file === '.wrangler' || file === 'dist') return
            const isLast = index === files.length - 1
            const fullPath = path.join(dir, file)
            const stat = fs.statSync(fullPath)

            output += `${prefix}${isLast ? '└── ' : '├── '}${file}\n`

            if (stat.isDirectory()) {
                output += naiveTree(fullPath, prefix + (isLast ? '    ' : '│   '))
            }
        })
    } catch (e) { }
    return output
}

export async function pullRepo(path: string): Promise<void> {
    console.log(`Pulling updates in ${path}...`)
    return new Promise((resolve, reject) => {
        const { spawn } = require("node:child_process")
        const child = spawn("git", ["pull"], {
            cwd: path,
            stdio: "inherit"
        })
        child.on("close", (code: number) => {
            if (code === 0) resolve()
            else reject(new Error(`git pull failed with code ${code}`))
        })
        child.on("error", (err: Error) => reject(err))
    })
}
