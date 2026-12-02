var e=`import { useEffect, useState } from "react";\r
\r
export interface StreamingTextProps {\r
  /** Full answer; it is revealed a few characters at a time. */\r
  readonly text: string;\r
  readonly running: boolean;\r
  readonly onDone: () => void;\r
  /** Characters added per tick. */\r
  readonly chunk?: number;\r
  readonly interval?: number;\r
}\r
\r
/**\r
 * Answer that appears as it is written, with a caret while it streams. The region is\r
 * aria-busy until it ends, so screen readers read the finished answer once instead of\r
 * every fragment; stopping keeps what was written so far.\r
 */\r
export function StreamingText({\r
  text,\r
  running,\r
  onDone,\r
  chunk = 3,\r
  interval = 40,\r
}: StreamingTextProps) {\r
  const [shown, setShown] = useState(0);\r
  const chars = Array.from(text);\r
  const done = shown >= chars.length;\r
\r
  useEffect(() => {\r
    if (!running || done) return;\r
    const timer = window.setInterval(\r
      () => setShown((count) => Math.min(chars.length, count + chunk)),\r
      interval,\r
    );\r
    return () => window.clearInterval(timer);\r
  }, [running, done, chars.length, chunk, interval]);\r
\r
  useEffect(() => {\r
    if (done) onDone();\r
  }, [done, onDone]);\r
\r
  return (\r
    <p\r
      aria-busy={running && !done}\r
      aria-live="polite"\r
      className="text-sm leading-relaxed whitespace-pre-wrap text-slate-900"\r
    >\r
      {chars.slice(0, shown).join("")}\r
      {running && !done ? (\r
        <span\r
          aria-hidden="true"\r
          className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse bg-slate-400 motion-reduce:animate-none"\r
        />\r
      ) : null}\r
    </p>\r
  );\r
}\r
`;export{e as default};