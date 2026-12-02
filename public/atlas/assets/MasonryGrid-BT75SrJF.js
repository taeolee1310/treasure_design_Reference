var e=`import type { ReactNode } from "react";\r
\r
export interface MasonryGridProps {\r
  readonly children: ReactNode;\r
  readonly columns: number;\r
  readonly label: string;\r
}\r
\r
/**\r
 * Cards of different heights packed like bricks with CSS columns. Items flow down each\r
 * column, so keep the DOM in the order people should read; each item avoids breaking\r
 * across columns. No JavaScript measuring is needed.\r
 */\r
export function MasonryGrid({ children, columns, label }: MasonryGridProps) {\r
  return (\r
    <ul\r
      aria-label={label}\r
      className="gap-3 [&>li]:mb-3 [&>li]:break-inside-avoid"\r
      style={{ columnCount: columns }}\r
    >\r
      {children}\r
    </ul>\r
  );\r
}\r
`;export{e as default};