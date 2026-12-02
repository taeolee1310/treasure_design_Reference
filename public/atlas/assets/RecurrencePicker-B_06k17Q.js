var e=`import { useId } from "react";\r
\r
export type Frequency = "daily" | "weekly" | "monthly";\r
export type RecurrenceEnd =\r
  { readonly type: "never" } | { readonly type: "count"; readonly count: number };\r
\r
export interface Recurrence {\r
  readonly frequency: Frequency;\r
  /** 0 = Sunday … 6 = Saturday; used when weekly. */\r
  readonly weekdays: readonly number[];\r
  readonly end: RecurrenceEnd;\r
}\r
\r
export interface RecurrenceLabels {\r
  readonly repeat: string;\r
  readonly frequencies: Record<Frequency, string>;\r
  /** Sunday first. */\r
  readonly weekdays: readonly string[];\r
  readonly ends: string;\r
  readonly never: string;\r
  readonly after: string;\r
  readonly times: string;\r
}\r
\r
export interface RecurrencePickerProps {\r
  readonly value: Recurrence;\r
  readonly onChange: (value: Recurrence) => void;\r
  readonly labels: RecurrenceLabels;\r
}\r
\r
/**\r
 * Repeat rule in three steps: how often, on which weekdays (only for weekly), and when it\r
 * stops. Weekdays are toggle buttons; the end is a radio pair with the count input\r
 * next to its option. Show the rule as a sentence next to it so people can check it.\r
 */\r
export function RecurrencePicker({ value, onChange, labels }: RecurrencePickerProps) {\r
  const id = useId();\r
  const count = value.end.type === "count" ? value.end.count : 10;\r
  return (\r
    <div className="space-y-3 text-sm">\r
      <div className="flex items-center gap-2">\r
        <label htmlFor={\`\${id}-frequency\`} className="font-medium text-slate-800">\r
          {labels.repeat}\r
        </label>\r
        <select\r
          id={\`\${id}-frequency\`}\r
          value={value.frequency}\r
          onChange={(event) => onChange({ ...value, frequency: event.target.value as Frequency })}\r
          className="rounded-lg border border-slate-300 bg-white px-2 py-1.5"\r
        >\r
          {(Object.keys(labels.frequencies) as Frequency[]).map((frequency) => (\r
            <option key={frequency} value={frequency}>\r
              {labels.frequencies[frequency]}\r
            </option>\r
          ))}\r
        </select>\r
      </div>\r
      {value.frequency === "weekly" ? (\r
        <div role="group" aria-label={labels.frequencies.weekly} className="flex gap-1">\r
          {labels.weekdays.map((day, index) => {\r
            const pressed = value.weekdays.includes(index);\r
            return (\r
              <button\r
                key={day}\r
                type="button"\r
                aria-pressed={pressed}\r
                onClick={() =>\r
                  onChange({\r
                    ...value,\r
                    weekdays: pressed\r
                      ? value.weekdays.filter((item) => item !== index)\r
                      : [...value.weekdays, index].sort(),\r
                  })\r
                }\r
                className="size-8 rounded-full border border-slate-300 text-xs text-slate-700 aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:text-white"\r
              >\r
                {day}\r
              </button>\r
            );\r
          })}\r
        </div>\r
      ) : null}\r
      <fieldset className="space-y-1.5">\r
        <legend className="font-medium text-slate-800">{labels.ends}</legend>\r
        <label className="flex items-center gap-2">\r
          <input\r
            type="radio"\r
            name={\`\${id}-end\`}\r
            checked={value.end.type === "never"}\r
            onChange={() => onChange({ ...value, end: { type: "never" } })}\r
          />\r
          {labels.never}\r
        </label>\r
        <label className="flex items-center gap-2">\r
          <input\r
            type="radio"\r
            name={\`\${id}-end\`}\r
            checked={value.end.type === "count"}\r
            onChange={() => onChange({ ...value, end: { type: "count", count } })}\r
          />\r
          {labels.after}\r
          <input\r
            type="number"\r
            min={1}\r
            max={99}\r
            value={count}\r
            aria-label={\`\${labels.after} \${labels.times}\`}\r
            onChange={(event) =>\r
              onChange({\r
                ...value,\r
                end: { type: "count", count: Math.max(1, Number(event.target.value) || 1) },\r
              })\r
            }\r
            className="w-14 rounded-md border border-slate-300 px-2 py-1"\r
          />\r
          {labels.times}\r
        </label>\r
      </fieldset>\r
    </div>\r
  );\r
}\r
`;export{e as default};