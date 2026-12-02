var e=`import { Children, type ReactNode } from "react";\r
\r
export interface StaggerProps {\r
  readonly children: ReactNode;\r
  /** Gap between the start of each item, in ms. Keep the total under about 400 ms. */\r
  readonly gap?: number;\r
  readonly label?: string;\r
}\r
\r
/**\r
 * List whose items fade up one after another when it appears, each starting \`gap\` ms\r
 * after the previous one. It uses CSS @starting-style, so it runs on mount; remount it\r
 * (change its key) to play again. Reduced motion shows all items at once.\r
 */\r
export function Stagger({ children, gap = 60, label }: StaggerProps) {\r
  return (\r
    <ul aria-label={label} className="grid gap-2">\r
      {Children.toArray(children).map((child, index) => (\r
        <li\r
          key={index}\r
          style={{ transitionDelay: \`\${index * gap}ms\` }}\r
          className="transition duration-300 ease-out motion-reduce:transition-none starting:translate-y-2 starting:opacity-0"\r
        >\r
          {child}\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
`;export{e as default};