---
title: "Deploy to Production"
description: "Workflow for deploying the application to production."
---

# Deploy to Production

## 1. Check for Uncommitted Changes
- Run `git status` to make sure there are no uncommitted changes.

## 2. Run the Deploy Script
- Run the `deploy` script from the root `package.json` file. This will deploy the backend worker.

## 3. Verify the Deployment
- Check the Cloudflare dashboard to ensure that the new version of the worker is live.
- Test the application to make sure that everything is working as expected.