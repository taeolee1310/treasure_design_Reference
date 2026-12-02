var e=`export interface RailItem {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly badge?: number;\r
}\r
\r
export interface NavigationRailProps {\r
  readonly items: readonly RailItem[];\r
  readonly activeId: string;\r
  readonly onSelect: (id: string) => void;\r
  readonly label?: string;\r
}\r
\r
/**\r
 * Slim vertical icon-and-label navigation rail designed for tablet and medium viewports,\r
 * bridging mobile bottom tab bars and full desktop sidebars.\r
 */\r
export function NavigationRail({\r
  items,\r
  activeId,\r
  onSelect,\r
  label = "주요 메뉴",\r
}: NavigationRailProps) {\r
  return (\r
    <nav\r
      aria-label={label}\r
      className="flex w-16 flex-col items-center gap-1 border-r border-slate-200 bg-slate-50 px-1.5 py-2"\r
    >\r
      {items.map((item) => {\r
        const active = item.id === activeId;\r
        return (\r
          <button\r
            key={item.id}\r
            type="button"\r
            aria-current={active ? "page" : undefined}\r
            onClick={() => onSelect(item.id)}\r
            className={\`relative flex w-full flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-[11px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${\r
              active\r
                ? "bg-blue-100 text-blue-900"\r
                : "text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"\r
            }\`}\r
          >\r
            <span\r
              aria-hidden="true"\r
              className={\`grid size-5 place-items-center rounded-md text-[10px] font-bold \${\r
                active ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700"\r
              }\`}\r
            >\r
              {item.label.slice(0, 1)}\r
            </span>\r
            <span>{item.label}</span>\r
            {item.badge ? (\r
              <span className="absolute top-1 right-1 rounded-full bg-rose-600 px-1 text-[9px] font-semibold text-white">\r
                {item.badge}\r
              </span>\r
            ) : null}\r
          </button>\r
        );\r
      })}\r
    </nav>\r
  );\r
}\r
`;export{e as default};