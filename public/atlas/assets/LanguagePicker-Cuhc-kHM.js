var e=`import { useId, useState } from "react";\r
\r
export interface Language {\r
  readonly code: string;\r
  /** Name in the language itself, e.g. "日本語". */\r
  readonly native: string;\r
  /** Name in the interface language, e.g. "일본어". */\r
  readonly local: string;\r
}\r
\r
export interface LanguagePickerProps {\r
  readonly languages: readonly Language[];\r
  readonly value: string;\r
  readonly onChange: (code: string) => void;\r
  readonly legend?: string;\r
  readonly searchLabel?: string;\r
  readonly emptyLabel?: string;\r
  readonly searchPlaceholder?: string;\r
}\r
\r
/**\r
 * Language list where each option is written in its own language first, so people who\r
 * cannot read the current interface can still find theirs, with a filter that matches\r
 * either name.\r
 */\r
export function LanguagePicker({\r
  languages,\r
  value,\r
  onChange,\r
  legend = "언어",\r
  searchLabel = "언어 찾기",\r
  emptyLabel = "찾는 언어가 없어요",\r
  searchPlaceholder,\r
}: LanguagePickerProps) {\r
  const name = useId();\r
  const [query, setQuery] = useState("");\r
  const q = query.trim().toLowerCase();\r
  const shown = languages.filter(\r
    (language) =>\r
      !q || \`\${language.native} \${language.local} \${language.code}\`.toLowerCase().includes(q),\r
  );\r
  return (\r
    <div className="grid gap-2 text-sm">\r
      <input\r
        type="search"\r
        aria-label={searchLabel}\r
        placeholder={searchPlaceholder}\r
        value={query}\r
        onChange={(event) => setQuery(event.target.value)}\r
        className="rounded-lg border border-slate-300 px-3 py-2"\r
      />\r
      <fieldset>\r
        <legend className="sr-only">{legend}</legend>\r
        <ul className="max-h-44 divide-y divide-slate-100 overflow-auto rounded-xl border border-slate-200">\r
          {shown.map((language) => (\r
            <li key={language.code}>\r
              <label className="flex cursor-pointer items-center gap-3 px-3 py-2 has-checked:bg-slate-50">\r
                <span className="flex-1">\r
                  <span lang={language.code} className="block text-slate-900">\r
                    {language.native}\r
                  </span>\r
                  <span className="text-xs text-slate-500">{language.local}</span>\r
                </span>\r
                <input\r
                  type="radio"\r
                  name={name}\r
                  checked={value === language.code}\r
                  onChange={() => onChange(language.code)}\r
                />\r
              </label>\r
            </li>\r
          ))}\r
          {shown.length === 0 ? <li className="px-3 py-2 text-slate-500">{emptyLabel}</li> : null}\r
        </ul>\r
      </fieldset>\r
    </div>\r
  );\r
}\r
`;export{e as default};