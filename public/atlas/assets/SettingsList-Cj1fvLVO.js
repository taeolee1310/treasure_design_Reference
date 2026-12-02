var e=`import { useId } from "react";\r
\r
export type SettingsRow =\r
  | {\r
      readonly id: string;\r
      readonly label: string;\r
      readonly kind: "switch";\r
      readonly checked: boolean;\r
      readonly description?: string;\r
    }\r
  | { readonly id: string; readonly label: string; readonly kind: "value"; readonly value: string }\r
  | {\r
      readonly id: string;\r
      readonly label: string;\r
      readonly kind: "action";\r
      readonly tone?: "danger";\r
    };\r
\r
export interface SettingsSection {\r
  readonly title: string;\r
  readonly rows: readonly SettingsRow[];\r
}\r
\r
export interface SettingsListProps {\r
  readonly sections: readonly SettingsSection[];\r
  readonly onToggle: (id: string, checked: boolean) => void;\r
  readonly onOpen: (id: string) => void;\r
}\r
\r
/**\r
 * Settings grouped under headings. Each row says what it does by its shape: a switch\r
 * changes at once, a value with a chevron opens a choice, and a plain action does\r
 * something (destructive ones in red).\r
 */\r
export function SettingsList({ sections, onToggle, onOpen }: SettingsListProps) {\r
  const id = useId();\r
  return (\r
    <div className="grid gap-4 text-sm">\r
      {sections.map((section, index) => (\r
        <section key={section.title} aria-labelledby={\`\${id}-\${index}\`}>\r
          <h3 id={\`\${id}-\${index}\`} className="mb-1 px-1 text-xs font-semibold text-slate-500">\r
            {section.title}\r
          </h3>\r
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">\r
            {section.rows.map((row) => (\r
              <li key={row.id}>\r
                {row.kind === "switch" ? (\r
                  <label className="flex cursor-pointer items-center gap-3 px-3 py-2.5">\r
                    <span className="flex-1">\r
                      <span className="block text-slate-900">{row.label}</span>\r
                      {row.description ? (\r
                        <span className="text-xs text-slate-500">{row.description}</span>\r
                      ) : null}\r
                    </span>\r
                    <input\r
                      type="checkbox"\r
                      role="switch"\r
                      checked={row.checked}\r
                      onChange={(event) => onToggle(row.id, event.target.checked)}\r
                      className="peer sr-only"\r
                    />\r
                    <span\r
                      aria-hidden="true"\r
                      className="relative h-5 w-9 rounded-full bg-slate-300 transition-colors peer-checked:bg-slate-900 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-4"\r
                    />\r
                  </label>\r
                ) : row.kind === "value" ? (\r
                  <button\r
                    type="button"\r
                    onClick={() => onOpen(row.id)}\r
                    className="flex w-full items-center gap-3 px-3 py-2.5 text-left"\r
                  >\r
                    <span className="flex-1 text-slate-900">{row.label}</span>\r
                    <span className="text-slate-500">{row.value}</span>\r
                    <span aria-hidden="true" className="text-slate-400">\r
                      ›\r
                    </span>\r
                  </button>\r
                ) : (\r
                  <button\r
                    type="button"\r
                    onClick={() => onOpen(row.id)}\r
                    className={\`w-full px-3 py-2.5 text-left \${row.tone === "danger" ? "text-rose-600" : "text-slate-900"}\`}\r
                  >\r
                    {row.label}\r
                  </button>\r
                )}\r
              </li>\r
            ))}\r
          </ul>\r
        </section>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};