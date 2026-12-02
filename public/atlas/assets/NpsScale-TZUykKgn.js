var e=`import { useId } from "react";\r
\r
export interface NpsScaleProps {\r
  readonly question: string;\r
  readonly value: number | null;\r
  readonly onChange: (value: number) => void;\r
  readonly lowLabel?: string;\r
  readonly highLabel?: string;\r
}\r
\r
/**\r
 * 0 to 10 likelihood scale as a row of radio buttons with the end labels spelled out.\r
 * Every score looks the same before choosing, so the scale does not nudge people\r
 * toward a number.\r
 */\r
export function NpsScale({\r
  question,\r
  value,\r
  onChange,\r
  lowLabel = "전혀 아니에요",\r
  highLabel = "매우 그래요",\r
}: NpsScaleProps) {\r
  const name = useId();\r
  return (\r
    <fieldset>\r
      <legend className="text-sm font-semibold text-slate-900">{question}</legend>\r
      <div className="mt-3 grid grid-cols-11 gap-1">\r
        {Array.from({ length: 11 }, (_, score) => (\r
          <label\r
            key={score}\r
            className="grid h-9 cursor-pointer place-items-center rounded-md border border-slate-200 text-sm text-slate-700 has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name={name}\r
              value={score}\r
              checked={value === score}\r
              onChange={() => onChange(score)}\r
              className="sr-only"\r
            />\r
            {score}\r
          </label>\r
        ))}\r
      </div>\r
      <p className="mt-1 flex justify-between text-xs text-slate-500">\r
        <span>0 {lowLabel}</span>\r
        <span>10 {highLabel}</span>\r
      </p>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};