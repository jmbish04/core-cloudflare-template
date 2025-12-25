import { Env } from './types';

export const loadConfig = (env?: Env) => {
    return {
        githubToken: env?.GITHUB_TOKEN || "",
        github_personal_access_token: env?.GITHUB_TOKEN || ""
    };
};
