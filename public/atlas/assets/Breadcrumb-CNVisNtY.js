var e=`import type { MouseEvent } from "react";\r
\r
export interface BreadcrumbItem {\r
  readonly label: string;\r
  readonly href: string;\r
}\r
\r
export interface BreadcrumbProps {\r
  /** Ordered from the root to the current page. The last item is the current page. */\r
  readonly items: readonly BreadcrumbItem[];\r
  readonly label?: string;\r
  /** Hook for client-side routers. Call \`event.preventDefault()\` to handle navigation yourself. */\r
  readonly onNavigate?: (item: BreadcrumbItem, event: MouseEvent<HTMLAnchorElement>) => void;\r
}\r
\r
/**\r
 * Hierarchical trail inside a \`nav\` landmark. The last item is marked with\r
 * \`aria-current="page"\` and is not a link.\r
 */\r
export function Breadcrumb({ items, label = "Breadcrumb", onNavigate }: BreadcrumbProps) {\r
  return (\r
    <nav aria-label={label}>\r
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">\r
        {items.map((item, index) => {\r
          const isCurrent = index === items.length - 1;\r
          return (\r
            <li key={item.href} className="flex items-center gap-1">\r
              {index > 0 ? (\r
                <svg\r
                  viewBox="0 0 20 20"\r
                  fill="currentColor"\r
                  aria-hidden="true"\r
                  className="size-4 text-slate-300"\r
                >\r
                  <path d="M7.3 5.3a1 1 0 0 1 1.4 0l4 4a1 1 0 0 1 0 1.4l-4 4a1 1 0 0 1-1.4-1.4L10.6 10 7.3 6.7a1 1 0 0 1 0-1.4Z" />\r
                </svg>\r
              ) : null}\r
              {isCurrent ? (\r
                <span aria-current="page" className="px-1 font-medium text-slate-900">\r
                  {item.label}\r
                </span>\r
              ) : (\r
                <a\r
                  href={item.href}\r
                  onClick={(event) => onNavigate?.(item, event)}\r
                  className="rounded px-1 underline-offset-4 hover:text-slate-900 hover:underline"\r
                >\r
                  {item.label}\r
                </a>\r
              )}\r
            </li>\r
          );\r
        })}\r
      </ol>\r
    </nav>\r
  );\r
}\r
`;export{e as default};