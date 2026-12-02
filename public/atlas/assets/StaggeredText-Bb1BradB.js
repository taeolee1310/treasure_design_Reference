var e=`export interface StaggeredTextProps {\r
  readonly lines: readonly string[];\r
  /** Reveal line by line or word by word. */\r
  readonly by?: "line" | "word";\r
  /** Gap between pieces in ms. */\r
  readonly gap?: number;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Heading whose lines (or words) rise in one after another when it mounts. It uses CSS\r
 * @starting-style, so remount it to replay. Screen readers get the full text, and\r
 * reduced motion shows everything at once.\r
 */\r
export function StaggeredText({\r
  lines,\r
  by = "line",\r
  gap = 120,\r
  className = "",\r
}: StaggeredTextProps) {\r
  let piece = 0;\r
  return (\r
    <p className={className}>\r
      <span className="sr-only">{lines.join(" ")}</span>\r
      {lines.map((line) => (\r
        <span key={line} aria-hidden="true" className="block">\r
          {(by === "line" ? [line] : line.split(" ")).map((part, index) => {\r
            const delay = piece++ * gap;\r
            return (\r
              <span key={index}>\r
                {index > 0 ? " " : null}\r
                <span\r
                  style={{ transitionDelay: \`\${delay}ms\` }}\r
                  className="inline-block transition duration-500 ease-out motion-reduce:transition-none starting:translate-y-3 starting:opacity-0"\r
                >\r
                  {part}\r
                </span>\r
              </span>\r
            );\r
          })}\r
        </span>\r
      ))}\r
    </p>\r
  );\r
}\r
`;export{e as default};