var e=`import type { ReactNode } from "react";\r
\r
export interface FabProps {\r
  readonly label: string;\r
  readonly icon: ReactNode;\r
  /** Show the label next to the icon; collapse it (e.g. while scrolling down). */\r
  readonly extended?: boolean;\r
  readonly onClick: () => void;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Floating action button for the one main action on a screen (새 메일, 글쓰기). Position\r
 * it yourself (fixed or sticky, bottom right, clear of the home indicator). It can shrink\r
 * to the icon while the user scrolls; the label stays as the accessible name.\r
 */\r
export function Fab({ label, icon, extended = true, onClick, className = "" }: FabProps) {\r
  return (\r
    <button\r
      type="button"\r
      aria-label={extended ? undefined : label}\r
      onClick={onClick}\r
      className={\`inline-flex h-14 items-center gap-2 rounded-2xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none \${className}\`}\r
    >\r
      <span aria-hidden="true" className="grid size-6 place-items-center">\r
        {icon}\r
      </span>\r
      {extended ? <span>{label}</span> : null}\r
    </button>\r
  );\r
}\r
`;export{e as default};