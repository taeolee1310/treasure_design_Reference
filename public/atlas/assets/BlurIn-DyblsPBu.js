var e=`import type { ReactNode } from "react";\r
\r
export interface BlurInProps {\r
  readonly children: ReactNode;\r
  readonly delay?: number;\r
}\r
\r
/**\r
 * Text that comes into focus: it starts blurred and faint and sharpens when it mounts.\r
 * Blur is costly on large areas, so keep it to a heading or a short line. Remount to\r
 * replay; reduced motion shows it sharp at once.\r
 */\r
export function BlurIn({ children, delay = 0 }: BlurInProps) {\r
  return (\r
    <div\r
      style={{ transitionDelay: \`\${delay}ms\` }}\r
      className="transition-[filter,opacity] duration-700 ease-out motion-reduce:transition-none starting:opacity-0 starting:blur-md"\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};