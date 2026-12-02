var e=`export interface FilterChipsProps {\r
  /** Group name, e.g. "편의시설". */\r
  readonly label: string;\r
  readonly options: readonly string[];\r
  readonly selected: readonly string[];\r
  readonly onChange: (selected: readonly string[]) => void;\r
}\r
\r
/**\r
 * Row of toggle chips that switch filters on and off. Each chip is a button with\r
 * aria-pressed, so its state is announced, and a check mark shows it without colour.\r
 */\r
export function FilterChips({ label, options, selected, onChange }: FilterChipsProps) {\r
  return (\r
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">\r
      {options.map((option) => {\r
        const pressed = selected.includes(option);\r
        return (\r
          <button\r
            key={option}\r
            type="button"\r
            aria-pressed={pressed}\r
            onClick={() =>\r
              onChange(pressed ? selected.filter((item) => item !== option) : [...selected, option])\r
            }\r
            className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
          >\r
            {pressed ? <span aria-hidden="true">✓</span> : null}\r
            {option}\r
          </button>\r
        );\r
      })}\r
    </div>\r
  );\r
}\r
`;export{e as default};