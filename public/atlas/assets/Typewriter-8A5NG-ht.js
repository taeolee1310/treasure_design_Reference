var e=`import { useEffect, useState } from "react";\r
\r
export interface TypewriterProps {\r
  readonly text: string;\r
  /** Milliseconds per character. */\r
  readonly speed?: number;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Sentence that appears one character at a time with a blinking caret, then stops.\r
 * Screen readers get the whole sentence from the start, and reduced motion shows\r
 * it at once.\r
 */\r
export function Typewriter({ text, speed = 70, className = "" }: TypewriterProps) {\r
  const [count, setCount] = useState(0);\r
  const chars = Array.from(text);\r
\r
  useEffect(() => {\r
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
    let shown = 0;\r
    const timer = window.setInterval(\r
      () => {\r
        shown = reduce ? chars.length : shown + 1;\r
        setCount(shown);\r
        if (shown >= chars.length) window.clearInterval(timer);\r
      },\r
      reduce ? 0 : speed,\r
    );\r
    return () => window.clearInterval(timer);\r
  }, [chars.length, speed]);\r
\r
  const done = count >= chars.length;\r
  return (\r
    <span className={className}>\r
      <span className="sr-only">{text}</span>\r
      <span aria-hidden="true">{chars.slice(0, count).join("")}</span>\r
      <span\r
        aria-hidden="true"\r
        className={\`ml-0.5 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-current \${done ? "animate-pulse motion-reduce:animate-none" : ""}\`}\r
      />\r
    </span>\r
  );\r
}\r
`;export{e as default};