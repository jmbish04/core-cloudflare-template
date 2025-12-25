import { Octokit } from "octokit"
import { loadConfig } from "../../../config"

export function getOctokit() {
    const config = loadConfig()
    if (!config.github_personal_access_token) {
        throw new Error("GITHUB_PERSONAL_ACCESS_TOKEN is required in .dev.vars or environment variables.")
    }

    return new Octokit({
        auth: config.github_personal_access_token
    })
}
