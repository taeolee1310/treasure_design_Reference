var e=`import type { ReactNode } from "react";\r
\r
export interface SidebarLayoutProps {\r
  readonly sidebar: ReactNode;\r
  readonly children: ReactNode;\r
  readonly sidebarLabel?: string;\r
}\r
\r
/**\r
 * Two columns: navigation on the left and the main content on the right. When the\r
 * container is narrow the sidebar moves above the content as a horizontal row (container\r
 * query), so the same markup works in a page or a panel. Reading order stays nav → main.\r
 */\r
export function SidebarLayout({ sidebar, children, sidebarLabel = "메뉴" }: SidebarLayoutProps) {\r
  return (\r
    <div className="@container h-full">\r
      <div className="flex h-full flex-col @sm:flex-row">\r
        <nav\r
          aria-label={sidebarLabel}\r
          className="shrink-0 border-b border-slate-200 bg-slate-50 p-2 @sm:w-36 @sm:border-r @sm:border-b-0"\r
        >\r
          {sidebar}\r
        </nav>\r
        <main className="min-w-0 flex-1 overflow-y-auto p-4">{children}</main>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};