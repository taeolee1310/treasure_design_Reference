var e=`import { useEffect, useState } from "react";\r
\r
export interface RotatingWordsProps {\r
  /** Text before the changing word. */\r
  readonly lead: string;\r
  readonly words: readonly string[];\r
  readonly interval?: number;\r
  readonly pauseLabel?: string;\r
  readonly playLabel?: string;\r
}\r
\r
/**\r
 * Sentence whose last word changes in place, rising out as the next one rises in.\r
 * Screen readers read every word once instead of each change; a pause button stops it\r
 * (WCAG 2.2.2), and reduced motion keeps the first word.\r
 */\r
export function RotatingWords({\r
  lead,\r
  words,\r
  interval = 2000,\r
  pauseLabel = "멈추기",\r
  playLabel = "재생",\r
}: RotatingWordsProps) {\r
  const [index, setIndex] = useState(0);\r
  const [paused, setPaused] = useState(false);\r
  const reduce =\r
    typeof window !== "undefined" &&\r
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
  const running = !paused && !reduce && words.length > 1;\r
\r
  useEffect(() => {\r
    if (!running) return;\r
    const timer = window.setInterval(\r
      () => setIndex((value) => (value + 1) % words.length),\r
      interval,\r
    );\r
    return () => window.clearInterval(timer);\r
  }, [running, interval, words.length]);\r
\r
  return (\r
    <div className="flex items-center gap-3">\r
      <p className="text-2xl font-bold text-slate-900">\r
        <span className="sr-only">\r
          {lead} {words.join(", ")}\r
        </span>\r
        <span aria-hidden="true">\r
          {lead}{" "}\r
          <span className="relative inline-grid overflow-hidden align-bottom">\r
            {words.map((word, wordIndex) => (\r
              <span\r
                key={word}\r
                className={\`col-start-1 row-start-1 transition duration-500 ease-out motion-reduce:transition-none \${wordIndex === index ? "translate-y-0 opacity-100" : wordIndex === (index - 1 + words.length) % words.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"}\`}\r
              >\r
                {word}\r
              </span>\r
            ))}\r
          </span>\r
        </span>\r
      </p>\r
      {words.length > 1 && !reduce ? (\r
        <button\r
          type="button"\r
          aria-pressed={paused}\r
          onClick={() => setPaused((value) => !value)}\r
          className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-700"\r
        >\r
          {paused ? playLabel : pauseLabel}\r
        </button>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};