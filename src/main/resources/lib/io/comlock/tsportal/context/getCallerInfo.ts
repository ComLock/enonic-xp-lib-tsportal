// Works in pure Nashorn (Enonic XP 7.x)

export function getCallerInfo(skipFrames = 2): { file?: string; line?: number; func?: string } | null {
  try {
    const err = new Error();
    if (!err.stack) return null;

    // Nashorn stack usually looks like:
    // Error
    //     at myFunction (/lib/my/controller.ts:42)
    //     at caller (/site/pages/index.ts:15)
    //     at <anonymous> (native)
    const lines = err.stack.split('\n').slice(skipFrames + 1); // skip Error + current fn + skipFrames

    if (lines.length === 0) return null;

    // Typical line: "    at functionName (path/to/file:line:column)" or "    at path/to/file:line"
    const match = lines[0].trim().match(/at\s+(?:([^ ]+)\s+)?\(([^:]+):(\d+)(?::\d+)?\)/) ||
                  lines[0].trim().match(/at\s+([^:]+):(\d+)(?::\d+)?/);

    if (!match) return null;

    const [, func, file, lineStr] = match;
    const line = parseInt(lineStr, 10) || 0;

    return {
      file: file || 'unknown',
      line,
      func: func || '<anonymous>'
    };
  } catch {
    return null;
  }
}
