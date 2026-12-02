var e=`import type { ReactNode } from "react";\r
\r
export interface BottomTab {\r
  readonly href: string;\r
  readonly label: string;\r
  readonly icon: ReactNode;\r
  /** Unread count; shown as a badge and added to the link name. */\r
  readonly badge?: number;\r
}\r
\r
export interface BottomTabBarProps {\r
  readonly tabs: readonly BottomTab[];\r
  readonly current: string;\r
  readonly onNavigate: (href: string) => void;\r
  readonly label?: string;\r
  readonly badgeLabel?: (count: number) => string;\r
}\r
\r
/**\r
 * Mobile navigation for three to five top-level screens, pinned to the bottom within\r
 * thumb reach. Every tab keeps a visible label under its icon; the current one is\r
 * aria-current="page". Leave room for the home indicator (safe-area-inset-bottom).\r
 */\r
export function BottomTabBar({\r
  tabs,\r
  current,\r
  onNavigate,\r
  label = "주요 화면",\r
  badgeLabel = (count) => \`새 알림 \${count}개\`,\r
}: BottomTabBarProps) {\r
  return (\r
    <nav\r
      aria-label={label}\r
      className="border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]"\r
    >\r
      <ul\r
        className="grid"\r
        style={{ gridTemplateColumns: \`repeat(\${tabs.length}, minmax(0, 1fr))\` }}\r
      >\r
        {tabs.map((tab) => (\r
          <li key={tab.href}>\r
            <a\r
              href={tab.href}\r
              aria-current={tab.href === current ? "page" : undefined}\r
              aria-label={tab.badge ? \`\${tab.label}, \${badgeLabel(tab.badge)}\` : undefined}\r
              onClick={(event) => {\r
                event.preventDefault();\r
                onNavigate(tab.href);\r
              }}\r
              className="flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] text-slate-500 focus-visible:bg-slate-100 focus-visible:outline-none aria-[current=page]:font-semibold aria-[current=page]:text-blue-600"\r
            >\r
              <span aria-hidden="true" className="relative size-6">\r
                {tab.icon}\r
                {tab.badge ? (\r
                  <span className="absolute -top-1 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[10px] font-semibold text-white">\r
                    {tab.badge}\r
                  </span>\r
                ) : null}\r
              </span>\r
              {tab.label}\r
            </a>\r
          </li>\r
        ))}\r
      </ul>\r
    </nav>\r
  );\r
}\r
`;export{e as default};