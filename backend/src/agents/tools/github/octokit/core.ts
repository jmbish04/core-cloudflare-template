/**
 * @file src/octokit/core.ts
 * @description This file initializes the Octokit REST and GraphQL clients with retry and throttling plugins.
 * @owner AI-Builder
 */

import { Octokit } from '@octokit/rest'
import { graphql } from '@octokit/graphql'
import { retry } from '@octokit/plugin-retry'
import { throttling } from '@octokit/plugin-throttling'
import { Env } from '../../../../types'

const MyOctokit = Octokit.plugin(retry, throttling)

let octokit: Octokit
let gql: typeof graphql

/**
 * Initializes the Octokit clients.
 * @param {Env} env - The Cloudflare Worker environment.
 */
const initOctokit = (env: Env) => {
  if (!octokit) {
    octokit = new MyOctokit({
      auth: env.GITHUB_TOKEN,
      throttle: {
        onRateLimit: (retryAfter, options, octokit, retryCount) => {
          octokit.log.warn(
            `Request quota exhausted for request ${options.method} ${options.url}`
          );

          if (retryCount < 1) {
            // only retries once
            octokit.log.info(`Retrying after ${retryAfter} seconds!`);
            return true;
          }
        },
        onSecondaryRateLimit: (retryAfter, options, octokit) => {
          // does not retry, only logs a warning
          octokit.log.warn(
            `SecondaryRateLimit detected for request ${options.method} ${options.url}`
          );
        },
      },
    })
  }
  if (!gql) {
    gql = graphql.defaults({
      headers: {
        authorization: `token ${env.GITHUB_TOKEN}`,
      },
    })
  }
}

/**
 * Returns the Octokit REST client.
 * @returns {Octokit} The Octokit REST client.
 */
export const getOctokit = (env: Env): Octokit => {
  initOctokit(env)
  return octokit
}

/**
 * Returns the Octokit GraphQL client.
 * @returns {graphql} The Octokit GraphQL client.
 */
export const getGraphql = (env: Env): typeof graphql => {
  initOctokit(env)
  return gql
}

/**
 * @extension_point
 * This is a good place to add other Octokit plugins or custom configurations.
 */
