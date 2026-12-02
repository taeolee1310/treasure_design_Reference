var e=`import { useId } from "react";\r
\r
export interface RadioOption {\r
  readonly value: string;\r
  readonly label: string;\r
  /** Second line, e.g. price and timing. */\r
  readonly description?: string;\r
}\r
\r
export interface RadioGroupProps {\r
  readonly legend: string;\r
  readonly options: readonly RadioOption[];\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
}\r
\r
/**\r
 * One choice out of a few, all visible at once. Built on native radio inputs in a\r
 * fieldset, so arrow keys, Tab order and form submission work as in plain HTML.\r
 * The whole card is the label, so the hit area is large.\r
 */\r
export function RadioGroup({ legend, options, value, onChange }: RadioGroupProps) {\r
  const name = useId();\r
  return (\r
    <fieldset>\r
      <legend className="text-sm font-medium text-slate-800">{legend}</legend>\r
      <div className="mt-2 space-y-2">\r
        {options.map((option) => (\r
          <label\r
            key={option.value}\r
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 has-checked:border-blue-600 has-checked:bg-blue-50 has-focus-visible:ring-2 has-focus-visible:ring-blue-600/30"\r
          >\r
            <input\r
              type="radio"\r
              name={name}\r
              value={option.value}\r
              checked={value === option.value}\r
              onChange={() => onChange(option.value)}\r
              className="mt-0.5 size-4 accent-blue-600"\r
            />\r
            <span>\r
              <span className="block text-sm font-medium text-slate-900">{option.label}</span>\r
              {option.description ? (\r
                <span className="block text-xs text-slate-500">{option.description}</span>\r
              ) : null}\r
            </span>\r
          </label>\r
        ))}\r
      </div>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};