var e=`import type { ReactNode } from "react";\r
\r
export interface ListItem {\r
  readonly id: string;\r
  readonly title: string;\r
  /** Second line, e.g. size and date. */\r
  readonly meta?: string;\r
  /** Decorative leading visual (icon, avatar). */\r
  readonly leading?: ReactNode;\r
  /** Short value on the right, e.g. "어제". */\r
  readonly trailing?: string;\r
}\r
\r
export interface ListProps {\r
  readonly label: string;\r
  readonly items: readonly ListItem[];\r
  readonly onSelect: (id: string) => void;\r
}\r
\r
/**\r
 * Rows with an icon, a title, a second line and a value on the right. Each row is one\r
 * button, so the whole row is the hit area and its name reads title first. Use a real\r
 * list so screen readers announce how many items there are.\r
 */\r
export function List({ label, items, onSelect }: ListProps) {\r
  return (\r
    <ul\r
      aria-label={label}\r
      className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white"\r
    >\r
      {items.map((item) => (\r
        <li key={item.id}>\r
          <button\r
            type="button"\r
            onClick={() => onSelect(item.id)}\r
            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none focus-visible:ring-inset"\r
          >\r
            {item.leading ? (\r
              <span\r
                aria-hidden="true"\r
                className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600"\r
              >\r
                {item.leading}\r
              </span>\r
            ) : null}\r
            <span className="min-w-0 flex-1">\r
              <span className="block truncate text-sm font-medium text-slate-900">\r
                {item.title}\r
              </span>\r
              {item.meta ? (\r
                <span className="block truncate text-xs text-slate-500">{item.meta}</span>\r
              ) : null}\r
            </span>\r
            {item.trailing ? (\r
              <span className="shrink-0 text-xs text-slate-500">{item.trailing}</span>\r
            ) : null}\r
            <span aria-hidden="true" className="shrink-0 text-slate-300">\r
              ›\r
            </span>\r
          </button>\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
`;export{e as default};