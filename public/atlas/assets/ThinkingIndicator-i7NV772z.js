var e=`import { useEffect, useState } from "react";\r
\r
export interface ThinkingIndicatorProps {\r
  readonly label?: string;\r
  /** Shows elapsed seconds after this many seconds, for long waits. */\r
  readonly showSecondsAfter?: number;\r
  readonly seconds?: (value: number) => string;\r
}\r
\r
/**\r
 * Small "thinking" bubble with three pulsing dots while an answer is being prepared.\r
 * After a few seconds it adds the elapsed time, so a long wait does not look stuck. It\r
 * is a status region; the dots stop for reduced motion.\r
 */\r
export function ThinkingIndicator({\r
  label = "생각하는 중",\r
  showSecondsAfter = 3,\r
  seconds = (value) => \`\${value}초\`,\r
}: ThinkingIndicatorProps) {\r
  const [elapsed, setElapsed] = useState(0);\r
\r
  useEffect(() => {\r
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);\r
    return () => window.clearInterval(timer);\r
  }, []);\r
\r
  return (\r
    <div\r
      role="status"\r
      className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm text-slate-600 shadow-sm"\r
    >\r
      <span aria-hidden="true" className="flex gap-1">\r
        {[0, 150, 300].map((delay) => (\r
          <span\r
            key={delay}\r
            className="size-1.5 animate-bounce rounded-full bg-slate-400 motion-reduce:animate-none"\r
            style={{ animationDelay: \`\${delay}ms\` }}\r
          />\r
        ))}\r
      </span>\r
      {label}\r
      {elapsed >= showSecondsAfter ? (\r
        <span className="text-xs text-slate-400 tabular-nums">{seconds(elapsed)}</span>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};