var e=`import type { ReactNode } from "react";\r
\r
export interface ToggleButtonProps {\r
  /** Accessible name; it stays the same whether pressed or not. */\r
  readonly label: string;\r
  readonly pressed: boolean;\r
  readonly onChange: (pressed: boolean) => void;\r
  /** Visible content, e.g. an icon or a letter. */\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Button that stays on or off after it is pressed (aria-pressed). The name does not\r
 * change with the state; the state is announced as "눌림"/"안 눌림". Group related\r
 * toggles in a toolbar.\r
 */\r
export function ToggleButton({ label, pressed, onChange, children }: ToggleButtonProps) {\r
  return (\r
    <button\r
      type="button"\r
      aria-label={label}\r
      aria-pressed={pressed}\r
      onClick={() => onChange(!pressed)}\r
      className="grid size-9 place-items-center rounded-md text-sm text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-pressed:bg-slate-900 aria-pressed:text-white"\r
    >\r
      {children}\r
    </button>\r
  );\r
}\r
`;export{e as default};