var e=`import { useEffect, useState } from "react";\r
\r
export interface CountUpProps {\r
  /** Final value. */\r
  readonly to: number;\r
  readonly from?: number;\r
  readonly duration?: number;\r
  readonly format?: (value: number) => string;\r
}\r
\r
const defaultFormat = (value: number) => Math.round(value).toLocaleString("ko-KR");\r
\r
/**\r
 * Number that runs up from \`from\` and slows down as it lands on \`to\` (ease-out).\r
 * Screen readers get only the final value, and reduced motion shows it right away.\r
 */\r
export function CountUp({ to, from = 0, duration = 1200, format = defaultFormat }: CountUpProps) {\r
  const [value, setValue] = useState(from);\r
\r
  useEffect(() => {\r
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
    const start = performance.now();\r
    let frame = 0;\r
    const step = (now: number) => {\r
      const t = reduce ? 1 : Math.min(1, (now - start) / duration);\r
      const eased = 1 - (1 - t) ** 3;\r
      setValue(from + (to - from) * eased);\r
      if (t < 1) frame = requestAnimationFrame(step);\r
    };\r
    frame = requestAnimationFrame(step);\r
    return () => cancelAnimationFrame(frame);\r
  }, [from, to, duration]);\r
\r
  return (\r
    <span className="tabular-nums">\r
      <span aria-hidden="true">{format(value)}</span>\r
      <span className="sr-only">{format(to)}</span>\r
    </span>\r
  );\r
}\r
`;export{e as default};