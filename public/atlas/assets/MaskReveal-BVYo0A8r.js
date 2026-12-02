var e=`export interface MaskRevealProps {\r
  readonly lines: readonly string[];\r
  readonly gap?: number;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Lines that slide up from behind an invisible edge, as if a cover lifts: each line sits\r
 * in an overflow-hidden box and starts one line-height below it. Remount to replay; the\r
 * full text goes to screen readers, and reduced motion shows it at once.\r
 */\r
export function MaskReveal({ lines, gap = 120, className = "" }: MaskRevealProps) {\r
  return (\r
    <p className={className}>\r
      <span className="sr-only">{lines.join(" ")}</span>\r
      {lines.map((line, index) => (\r
        <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.1em]">\r
          <span\r
            style={{ transitionDelay: \`\${index * gap}ms\` }}\r
            className="block transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none starting:translate-y-[110%]"\r
          >\r
            {line}\r
          </span>\r
        </span>\r
      ))}\r
    </p>\r
  );\r
}\r
`;export{e as default};