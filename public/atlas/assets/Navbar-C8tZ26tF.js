var e=`import type { ReactNode } from "react";\r
\r
export interface NavItem {\r
  readonly href: string;\r
  readonly label: string;\r
}\r
\r
export interface NavbarProps {\r
  readonly brand: ReactNode;\r
  readonly items: readonly NavItem[];\r
  /** href of the page being shown. */\r
  readonly current: string;\r
  readonly onNavigate?: (href: string) => void;\r
  /** Right side, e.g. a sign-in button. */\r
  readonly action?: ReactNode;\r
  readonly label?: string;\r
}\r
\r
/**\r
 * Site-wide top navigation: brand on the left, a few top-level links, one action on the\r
 * right. The current page is marked with aria-current="page" and an underline, not by\r
 * colour alone. Keep it to five or six links; collapse into a mobile menu below that.\r
 */\r
export function Navbar({\r
  brand,\r
  items,\r
  current,\r
  onNavigate,\r
  action,\r
  label = "주 메뉴",\r
}: NavbarProps) {\r
  return (\r
    <header className="flex h-14 items-center gap-6 border-b border-slate-200 bg-white px-4">\r
      <div className="shrink-0 text-sm font-bold text-slate-900">{brand}</div>\r
      <nav aria-label={label} className="min-w-0 flex-1">\r
        <ul className="flex gap-1">\r
          {items.map((item) => (\r
            <li key={item.href}>\r
              <a\r
                href={item.href}\r
                aria-current={item.href === current ? "page" : undefined}\r
                onClick={(event) => {\r
                  if (!onNavigate) return;\r
                  event.preventDefault();\r
                  onNavigate(item.href);\r
                }}\r
                className="relative block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-[current=page]:font-semibold aria-[current=page]:text-slate-900 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-[9px] aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-slate-900"\r
              >\r
                {item.label}\r
              </a>\r
            </li>\r
          ))}\r
        </ul>\r
      </nav>\r
      {action ? <div className="shrink-0">{action}</div> : null}\r
    </header>\r
  );\r
}\r
`;export{e as default};