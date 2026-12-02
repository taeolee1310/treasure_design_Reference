var e=`import type { ReactNode } from "react";\r
\r
export interface CardGridProps {\r
  readonly label: string;\r
  readonly children: ReactNode;\r
  /** Columns on a wide container. */\r
  readonly columns?: 2 | 3;\r
}\r
\r
/**\r
 * Repeated cards on an even grid. Each card is a flex column whose action sits at the\r
 * bottom (mt-auto), so buttons line up across a row even when titles wrap differently.\r
 * Columns follow the container width.\r
 */\r
export function CardGrid({ label, children, columns = 3 }: CardGridProps) {\r
  return (\r
    <div className="@container">\r
      <ul\r
        aria-label={label}\r
        className={\`grid grid-cols-1 gap-3 @xs:grid-cols-2 \${columns === 3 ? "@md:grid-cols-3" : ""} [&>li]:flex [&>li]:flex-col\`}\r
      >\r
        {children}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};