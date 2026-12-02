var e=`import { useId } from "react";\r
\r
export interface TimePickerProps {\r
  readonly label: string;\r
  /** "HH:MM", 24-hour. */\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  readonly minuteStep?: number;\r
  /** Earliest and latest hour offered, e.g. opening hours. */\r
  readonly fromHour?: number;\r
  readonly toHour?: number;\r
  readonly hourLabel?: string;\r
  readonly minuteLabel?: string;\r
}\r
\r
const pad = (number: number) => String(number).padStart(2, "0");\r
\r
/**\r
 * Hour and minute as two native selects in one fieldset. Offering only valid steps\r
 * (every 10 minutes, opening hours) avoids typing errors, and each select opens the\r
 * platform picker on phones.\r
 */\r
export function TimePicker({\r
  label,\r
  value,\r
  onChange,\r
  minuteStep = 10,\r
  fromHour = 0,\r
  toHour = 23,\r
  hourLabel = "시",\r
  minuteLabel = "분",\r
}: TimePickerProps) {\r
  const id = useId();\r
  const [hour = "00", minute = "00"] = value.split(":");\r
  const hours = Array.from({ length: toHour - fromHour + 1 }, (_, index) => pad(fromHour + index));\r
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, index) =>\r
    pad(index * minuteStep),\r
  );\r
  const selectClass =\r
    "appearance-none rounded-lg border border-slate-300 bg-white py-2 pr-7 pl-3 text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none";\r
\r
  return (\r
    <fieldset>\r
      <legend className="text-sm font-medium text-slate-800">{label}</legend>\r
      <div className="mt-1.5 flex items-center gap-2">\r
        <label htmlFor={\`\${id}-hour\`} className="sr-only">\r
          {hourLabel}\r
        </label>\r
        <select\r
          id={\`\${id}-hour\`}\r
          value={hour}\r
          onChange={(event) => onChange(\`\${event.target.value}:\${minute}\`)}\r
          className={selectClass}\r
        >\r
          {hours.map((item) => (\r
            <option key={item} value={item}>\r
              {item}\r
            </option>\r
          ))}\r
        </select>\r
        <span aria-hidden="true" className="text-sm text-slate-500">\r
          {hourLabel}\r
        </span>\r
        <label htmlFor={\`\${id}-minute\`} className="sr-only">\r
          {minuteLabel}\r
        </label>\r
        <select\r
          id={\`\${id}-minute\`}\r
          value={minute}\r
          onChange={(event) => onChange(\`\${hour}:\${event.target.value}\`)}\r
          className={selectClass}\r
        >\r
          {minutes.map((item) => (\r
            <option key={item} value={item}>\r
              {item}\r
            </option>\r
          ))}\r
        </select>\r
        <span aria-hidden="true" className="text-sm text-slate-500">\r
          {minuteLabel}\r
        </span>\r
      </div>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};