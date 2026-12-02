var e=`import { useEffect, useRef } from "react";\r
\r
export interface TermsItem {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly required: boolean;\r
}\r
\r
export interface TermsAgreementProps {\r
  readonly items: readonly TermsItem[];\r
  readonly checked: ReadonlySet<string>;\r
  readonly onChange: (checked: ReadonlySet<string>) => void;\r
  readonly onView: (id: string) => void;\r
  readonly allLabel?: string;\r
  readonly requiredLabel?: string;\r
  readonly optionalLabel?: string;\r
  readonly viewLabel?: string;\r
}\r
\r
/**\r
 * Sign-up agreements with 전체 동의 on top and each item marked 필수 or 선택. 전체 동의\r
 * is mixed (indeterminate) when only some are checked, and every item can be opened to\r
 * read. Optional items are never checked for people.\r
 */\r
export function TermsAgreement({\r
  items,\r
  checked,\r
  onChange,\r
  onView,\r
  allLabel = "전체 동의",\r
  requiredLabel = "필수",\r
  optionalLabel = "선택",\r
  viewLabel = "보기",\r
}: TermsAgreementProps) {\r
  const allRef = useRef<HTMLInputElement>(null);\r
  const all = items.every((item) => checked.has(item.id));\r
  const some = items.some((item) => checked.has(item.id));\r
\r
  useEffect(() => {\r
    if (allRef.current) allRef.current.indeterminate = some && !all;\r
  }, [some, all]);\r
\r
  function toggle(id: string) {\r
    const next = new Set(checked);\r
    if (next.has(id)) next.delete(id);\r
    else next.add(id);\r
    onChange(next);\r
  }\r
\r
  return (\r
    <fieldset className="grid gap-1">\r
      <legend className="sr-only">약관 동의</legend>\r
      <label className="flex items-center gap-3 rounded-lg bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-900">\r
        <input\r
          ref={allRef}\r
          type="checkbox"\r
          checked={all}\r
          onChange={() => onChange(all ? new Set() : new Set(items.map((item) => item.id)))}\r
          className="size-4 accent-slate-900"\r
        />\r
        {allLabel}\r
      </label>\r
      {items.map((item) => (\r
        <div key={item.id} className="flex items-center gap-3 px-3 py-2">\r
          <label className="flex flex-1 items-center gap-3 text-sm text-slate-800">\r
            <input\r
              type="checkbox"\r
              checked={checked.has(item.id)}\r
              onChange={() => toggle(item.id)}\r
              className="size-4 accent-slate-900"\r
            />\r
            <span>\r
              <span className={item.required ? "text-blue-700" : "text-slate-500"}>\r
                [{item.required ? requiredLabel : optionalLabel}]\r
              </span>{" "}\r
              {item.label}\r
            </span>\r
          </label>\r
          <button\r
            type="button"\r
            onClick={() => onView(item.id)}\r
            aria-label={\`\${item.label} \${viewLabel}\`}\r
            className="text-xs text-slate-500 underline underline-offset-2"\r
          >\r
            {viewLabel}\r
          </button>\r
        </div>\r
      ))}\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};