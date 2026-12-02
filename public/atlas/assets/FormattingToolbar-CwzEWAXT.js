var e=`export type FormatKey = "bold" | "italic" | "code";\r
\r
export interface FormattingToolbarProps {\r
  readonly active: Readonly<Record<FormatKey, boolean>>;\r
  readonly onToggle: (format: FormatKey) => void;\r
}\r
\r
const FORMATS: readonly {\r
  readonly key: FormatKey;\r
  readonly short: string;\r
  readonly label: string;\r
}[] = [\r
  { key: "bold", short: "B", label: "굵게" },\r
  { key: "italic", short: "I", label: "기울임" },\r
  { key: "code", short: "</>", label: "코드" },\r
];\r
\r
/**\r
 * Compact floating formatting toolbar (bubble menu) that surfaces text styling toggles\r
 * right beside selected text without cluttering the editor header.\r
 */\r
export function FormattingToolbar({ active, onToggle }: FormattingToolbarProps) {\r
  return (\r
    <div\r
      role="toolbar"\r
      aria-label="텍스트 서식"\r
      className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-900 p-1 text-white shadow-sm"\r
    >\r
      {FORMATS.map((item) => (\r
        <button\r
          key={item.key}\r
          type="button"\r
          aria-label={item.label}\r
          aria-pressed={active[item.key]}\r
          onClick={() => onToggle(item.key)}\r
          className={\`rounded px-2 py-1 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none \${\r
            active[item.key] ? "bg-blue-600 text-white" : "text-slate-200 hover:bg-slate-800"\r
          }\`}\r
        >\r
          {item.short}\r
        </button>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};