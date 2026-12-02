var e=`import { useId } from "react";\r
\r
export type ThemeChoice = "system" | "light" | "dark";\r
\r
export interface ThemeSwitcherProps {\r
  readonly value: ThemeChoice;\r
  readonly onChange: (value: ThemeChoice) => void;\r
  /** What the system setting resolves to right now, shown next to the system option. */\r
  readonly systemTheme: "light" | "dark";\r
  readonly labels?: {\r
    readonly legend: string;\r
    readonly system: string;\r
    readonly light: string;\r
    readonly dark: string;\r
    readonly now: (theme: string) => string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  legend: "화면 모드",\r
  system: "시스템 설정",\r
  light: "라이트",\r
  dark: "다크",\r
  now: (theme: string) => \`지금은 \${theme}\`,\r
};\r
\r
/**\r
 * Light, dark or follow the device, as three radio cards with a small preview each. The\r
 * system option also says what it currently resolves to, so choosing it is not a guess.\r
 */\r
export function ThemeSwitcher({\r
  value,\r
  onChange,\r
  systemTheme,\r
  labels = DEFAULT_LABELS,\r
}: ThemeSwitcherProps) {\r
  const name = useId();\r
  const options: readonly {\r
    readonly id: ThemeChoice;\r
    readonly label: string;\r
    readonly preview: "light" | "dark" | "split";\r
  }[] = [\r
    { id: "system", label: labels.system, preview: "split" },\r
    { id: "light", label: labels.light, preview: "light" },\r
    { id: "dark", label: labels.dark, preview: "dark" },\r
  ];\r
  return (\r
    <fieldset className="grid gap-2 text-sm">\r
      <legend className="mb-1 font-semibold text-slate-900">{labels.legend}</legend>\r
      <div className="grid grid-cols-3 gap-2">\r
        {options.map((option) => (\r
          <label\r
            key={option.id}\r
            className="grid cursor-pointer gap-1.5 rounded-xl border border-slate-200 p-2 text-center has-checked:border-slate-900 has-checked:ring-1 has-checked:ring-slate-900 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name={name}\r
              checked={value === option.id}\r
              onChange={() => onChange(option.id)}\r
              className="sr-only"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="flex h-12 overflow-hidden rounded-md border border-slate-200"\r
            >\r
              {option.preview !== "dark" ? (\r
                <span className="grid flex-1 content-start gap-1 bg-white p-1.5">\r
                  <span className="h-1.5 w-3/4 rounded bg-slate-300" />\r
                  <span className="h-1.5 w-1/2 rounded bg-slate-200" />\r
                </span>\r
              ) : null}\r
              {option.preview !== "light" ? (\r
                <span className="grid flex-1 content-start gap-1 bg-slate-900 p-1.5">\r
                  <span className="h-1.5 w-3/4 rounded bg-slate-600" />\r
                  <span className="h-1.5 w-1/2 rounded bg-slate-700" />\r
                </span>\r
              ) : null}\r
            </span>\r
            <span className="text-slate-900">{option.label}</span>\r
            {option.id === "system" ? (\r
              <span className="text-[11px] text-slate-500">\r
                {labels.now(systemTheme === "dark" ? labels.dark : labels.light)}\r
              </span>\r
            ) : null}\r
          </label>\r
        ))}\r
      </div>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};