var e=`import { useEffect, useState } from "react";\r
\r
const GLYPHS = "!<>-_/[]{}=+*^?#";\r
\r
export interface TextScrambleProps {\r
  readonly text: string;\r
  readonly duration?: number;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Text that starts as random symbols and settles into the real characters from left to\r
 * right. Spaces stay put so the word shapes show early. Screen readers get the real text\r
 * throughout, and reduced motion shows it at once.\r
 */\r
export function TextScramble({ text, duration = 800, className = "" }: TextScrambleProps) {\r
  const chars = Array.from(text);\r
  const [shown, setShown] = useState(() =>\r
    chars.map((char) => (char === " " ? " " : GLYPHS[0])).join(""),\r
  );\r
\r
  useEffect(() => {\r
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;\r
    const letters = Array.from(text);\r
    const start = performance.now();\r
    let frame = 0;\r
    const step = (now: number) => {\r
      const progress = reduce ? 1 : Math.min(1, (now - start) / duration);\r
      const settled = Math.floor(progress * letters.length);\r
      setShown(\r
        letters\r
          .map((char, index) => {\r
            if (index < settled || char === " ") return char;\r
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];\r
          })\r
          .join(""),\r
      );\r
      if (progress < 1) frame = requestAnimationFrame(step);\r
    };\r
    frame = requestAnimationFrame(step);\r
    return () => cancelAnimationFrame(frame);\r
  }, [text, duration]);\r
\r
  return (\r
    <span className={\`font-mono \${className}\`}>\r
      <span className="sr-only">{text}</span>\r
      <span aria-hidden="true">{shown}</span>\r
    </span>\r
  );\r
}\r
`;export{e as default};