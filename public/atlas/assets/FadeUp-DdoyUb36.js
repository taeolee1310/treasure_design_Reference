var e=`import type { ReactNode } from "react";\r
\r
export interface FadeUpProps {\r
  readonly children: ReactNode;\r
  /** Start delay in ms, to follow a heading with its body text. */\r
  readonly delay?: number;\r
  /** Distance travelled, in px. Keep it short (8–16). */\r
  readonly distance?: number;\r
}\r
\r
/**\r
 * Text that rises a few pixels while it goes from clear to solid when it mounts, the\r
 * quiet default for new copy. It uses CSS @starting-style, so remount it to replay;\r
 * reduced motion keeps only the fade.\r
 */\r
export function FadeUp({ children, delay = 0, distance = 12 }: FadeUpProps) {\r
  return (\r
    <div\r
      style={{ transitionDelay: \`\${delay}ms\`, ["--fade-up-distance" as string]: \`\${distance}px\` }}\r
      className="transition duration-500 ease-out motion-reduce:transition-opacity starting:translate-y-(--fade-up-distance) starting:opacity-0 motion-reduce:starting:translate-y-0"\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};