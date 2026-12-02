var e=`export interface FilterOption {\r
  readonly value: string;\r
  readonly label: string;\r
}\r
\r
export interface FilterGroup {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly options: readonly FilterOption[];\r
}\r
\r
export interface SearchFiltersProps {\r
  readonly groups: readonly FilterGroup[];\r
  /** Selected option values, by group id. */\r
  readonly selected: Readonly<Record<string, readonly string[]>>;\r
  readonly onChange: (groupId: string, values: readonly string[]) => void;\r
  /** Result count after the filters, e.g. "결과 3개". */\r
  readonly resultLabel: string;\r
  readonly clearLabel?: string;\r
  readonly removeLabel?: (label: string) => string;\r
}\r
\r
/**\r
 * Filters that narrow search results, applied as soon as they change. The applied\r
 * ones are summed up above the results as chips that can be removed one by one, and\r
 * the new result count is announced politely.\r
 */\r
export function SearchFilters({\r
  groups,\r
  selected,\r
  onChange,\r
  resultLabel,\r
  clearLabel = "모두 지우기",\r
  removeLabel = (label) => \`\${label} 필터 해제\`,\r
}: SearchFiltersProps) {\r
  const applied = groups.flatMap((group) =>\r
    group.options\r
      .filter((option) => selected[group.id]?.includes(option.value))\r
      .map((option) => ({ group, option })),\r
  );\r
\r
  function toggle(group: FilterGroup, value: string, on: boolean) {\r
    const current = selected[group.id] ?? [];\r
    onChange(group.id, on ? [...current, value] : current.filter((item) => item !== value));\r
  }\r
\r
  return (\r
    <div className="grid gap-3">\r
      {groups.map((group) => (\r
        <fieldset key={group.id}>\r
          <legend className="text-xs font-semibold text-slate-600">{group.label}</legend>\r
          <div className="mt-1.5 flex flex-wrap gap-1.5">\r
            {group.options.map((option) => (\r
              <label\r
                key={option.value}\r
                className="cursor-pointer rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700 has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
              >\r
                <input\r
                  type="checkbox"\r
                  className="sr-only"\r
                  checked={selected[group.id]?.includes(option.value) ?? false}\r
                  onChange={(event) => toggle(group, option.value, event.target.checked)}\r
                />\r
                {option.label}\r
              </label>\r
            ))}\r
          </div>\r
        </fieldset>\r
      ))}\r
      <div className="flex min-h-7 flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">\r
        <p aria-live="polite" className="mr-1 text-sm font-semibold text-slate-900">\r
          {resultLabel}\r
        </p>\r
        {applied.map(({ group, option }) => (\r
          <button\r
            key={\`\${group.id}-\${option.value}\`}\r
            type="button"\r
            aria-label={removeLabel(option.label)}\r
            onClick={() => toggle(group, option.value, false)}\r
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700"\r
          >\r
            {option.label}\r
            <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3">\r
              <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" />\r
            </svg>\r
          </button>\r
        ))}\r
        {applied.length > 0 ? (\r
          <button\r
            type="button"\r
            onClick={() => groups.forEach((group) => onChange(group.id, []))}\r
            className="ml-auto text-xs text-slate-500 underline"\r
          >\r
            {clearLabel}\r
          </button>\r
        ) : null}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};