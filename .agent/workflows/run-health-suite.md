---
description: Force a system-wide health validation run
---

# Trigger System Health Check

1. **Trigger Run**
   ```bash
   curl -X POST https://YOUR_WORKER_URL/api/health/run
   ```

2. **Monitor Output**
   - Watch for `overall_status` in response.
   - If `unhealthy`, inspect `results` array.

3. // turbo
   **Analyze Failures**
   - Check `ai_analysis` field in failed results.
   - Run suggested remediation commands.

4. **Verify Fix**
   - Re-run step 1.