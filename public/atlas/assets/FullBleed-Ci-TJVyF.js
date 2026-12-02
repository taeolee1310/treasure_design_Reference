var e=`import type { ReactNode } from "react";\r
\r
/**\r
 * Article column with a readable measure whose children can break out to the full\r
 * container width. Wrap a child in <Bleed> to make it edge to edge; text stays in the\r
 * center column. Uses named grid lines, so no negative margins or 100vw hacks.\r
 */\r
export function FullBleedLayout({\r
  children,\r
  measure = "20rem",\r
}: {\r
  readonly children: ReactNode;\r
  readonly measure?: string;\r
}) {\r
  return (\r
    <div\r
      className="grid [&>*]:col-[content] [&>[data-bleed]]:col-[full]"\r
      style={{\r
        gridTemplateColumns: \`[full-start] minmax(1rem, 1fr) [content-start] min(\${measure}, 100% - 2rem) [content-end] minmax(1rem, 1fr) [full-end]\`,\r
      }}\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
\r
export function Bleed({\r
  children,\r
  enabled = true,\r
}: {\r
  readonly children: ReactNode;\r
  readonly enabled?: boolean;\r
}) {\r
  return <div data-bleed={enabled ? "" : undefined}>{children}</div>;\r
}\r
`;export{e as default};