export class Logger {
  private logs: string[] = [];

  private getCallerInfo(): { file: string; line: string } {
    // This is a simplified approach to get caller info in V8 workers.
    // It might not be perfectly reliable in all cases.
    try {
      throw new Error();
    } catch (e: any) {
      const stack = e.stack?.split('\n');
      if (stack && stack.length > 3) {
        // The third line in the stack trace is likely the caller of the log method.
        const callerLine = stack[3];
        const match = callerLine.match(/at\s+(?:.*\s+\()?(.*):(\d+):\d+\)?$/);
        if (match && match[1] && match[2]) {
          const filePath = match[1]; // Keep full path or use simple replacement if needed
          return { file: filePath, line: match[2] };
        }
      }
    }
    return { file: 'unknown', line: '0' };
  }

  log(level: 'INFO' | 'WARN' | 'ERROR', message: string, data?: any) {
    // Note: getCallerInfo is disabled for now as it's unreliable in Bun/Workerd.
    // When the runtime provides a standard way to get caller info, this can be re-enabled.
    // const { file, line } = this.getCallerInfo();
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${level}] ${message} ${data ? JSON.stringify(data) : ''
      }`;

    // In a Worker environment, you'd use console.log, etc.
    // This will output to the wrangler dev console.
    console.log(logEntry);

    // Buffer for the health result
    this.logs.push(logEntry);
  }

  flush(): string[] {
    const flushed = [...this.logs];
    this.logs = [];
    return flushed;
  }
}
