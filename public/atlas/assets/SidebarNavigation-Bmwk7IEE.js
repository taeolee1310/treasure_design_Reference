var e=`import { useId, useState, type ReactNode } from "react";\r
\r
export interface SidebarLink {\r
  readonly href: string;\r
  readonly label: string;\r
  readonly icon?: ReactNode;\r
}\r
\r
export interface SidebarGroup {\r
  readonly label: string;\r
  readonly icon?: ReactNode;\r
  readonly links: readonly SidebarLink[];\r
}\r
\r
export type SidebarEntry = SidebarLink | SidebarGroup;\r
\r
export interface SidebarNavigationProps {\r
  readonly label: string;\r
  readonly entries: readonly SidebarEntry[];\r
  readonly current: string;\r
  readonly onNavigate: (href: string) => void;\r
}\r
\r
const isGroup = (entry: SidebarEntry): entry is SidebarGroup => "links" in entry;\r
\r
const linkClass =\r
  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-[current=page]:bg-slate-900 aria-[current=page]:font-medium aria-[current=page]:text-white";\r
\r
function Group({\r
  group,\r
  current,\r
  onNavigate,\r
}: {\r
  readonly group: SidebarGroup;\r
  readonly current: string;\r
  readonly onNavigate: (href: string) => void;\r
}) {\r
  const listId = useId();\r
  const containsCurrent = group.links.some((link) => link.href === current);\r
  const [open, setOpen] = useState(containsCurrent);\r
  return (\r
    <li>\r
      <button\r
        type="button"\r
        aria-expanded={open}\r
        aria-controls={listId}\r
        onClick={() => setOpen((value) => !value)}\r
        className={linkClass}\r
      >\r
        {group.icon ? (\r
          <span aria-hidden="true" className="size-4">\r
            {group.icon}\r
          </span>\r
        ) : null}\r
        <span className="flex-1">{group.label}</span>\r
        <span\r
          aria-hidden="true"\r
          className={\`text-xs transition-transform motion-reduce:transition-none \${open ? "rotate-90" : ""}\`}\r
        >\r
          ›\r
        </span>\r
      </button>\r
      <ul\r
        id={listId}\r
        hidden={!open}\r
        className="mt-0.5 ml-5 space-y-0.5 border-l border-slate-200 pl-2"\r
      >\r
        {group.links.map((link) => (\r
          <li key={link.href}>\r
            <a\r
              href={link.href}\r
              aria-current={link.href === current ? "page" : undefined}\r
              onClick={(event) => {\r
                event.preventDefault();\r
                onNavigate(link.href);\r
              }}\r
              className={linkClass}\r
            >\r
              {link.label}\r
            </a>\r
          </li>\r
        ))}\r
      </ul>\r
    </li>\r
  );\r
}\r
\r
/**\r
 * Fixed vertical navigation for apps with many sections. Groups expand in place\r
 * (disclosure buttons) and the group holding the current page starts open. The current\r
 * page has aria-current="page" and a filled background.\r
 */\r
export function SidebarNavigation({ label, entries, current, onNavigate }: SidebarNavigationProps) {\r
  return (\r
    <nav aria-label={label} className="w-52 shrink-0 border-r border-slate-200 bg-white p-2">\r
      <ul className="space-y-0.5">\r
        {entries.map((entry) =>\r
          isGroup(entry) ? (\r
            <Group key={entry.label} group={entry} current={current} onNavigate={onNavigate} />\r
          ) : (\r
            <li key={entry.href}>\r
              <a\r
                href={entry.href}\r
                aria-current={entry.href === current ? "page" : undefined}\r
                onClick={(event) => {\r
                  event.preventDefault();\r
                  onNavigate(entry.href);\r
                }}\r
                className={linkClass}\r
              >\r
                {entry.icon ? (\r
                  <span aria-hidden="true" className="size-4">\r
                    {entry.icon}\r
                  </span>\r
                ) : null}\r
                {entry.label}\r
              </a>\r
            </li>\r
          ),\r
        )}\r
      </ul>\r
    </nav>\r
  );\r
}\r
`;export{e as default};