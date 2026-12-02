var e=`import { useId } from "react";\r
\r
export interface SliderProps {\r
  readonly label: string;\r
  readonly min: number;\r
  readonly max: number;\r
  readonly step?: number;\r
  readonly value: number;\r
  readonly onChange: (value: number) => void;\r
  /** Human text for the value, read by screen readers too (aria-valuetext). */\r
  readonly format?: (value: number) => string;\r
}\r
\r
/**\r
 * Pick a value by dragging. A styled native range input: arrow keys, Page Up/Down,\r
 * Home/End and touch all work, and \`format\` turns the number into words for display\r
 * and for aria-valuetext ("35,000원" instead of "35000").\r
 */\r
export function Slider({\r
  label,\r
  min,\r
  max,\r
  step = 1,\r
  value,\r
  onChange,\r
  format = String,\r
}: SliderProps) {\r
  const id = useId();\r
  const percent = ((value - min) / (max - min)) * 100;\r
  return (\r
    <div>\r
      <div className="flex items-baseline justify-between">\r
        <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
          {label}\r
        </label>\r
        <output htmlFor={id} className="text-sm font-semibold text-slate-900 tabular-nums">\r
          {format(value)}\r
        </output>\r
      </div>\r
      <input\r
        id={id}\r
        type="range"\r
        min={min}\r
        max={max}\r
        step={step}\r
        value={value}\r
        aria-valuetext={format(value)}\r
        onChange={(event) => onChange(Number(event.target.value))}\r
        style={{\r
          background: \`linear-gradient(to right, #2563eb \${percent}%, #e2e8f0 \${percent}%)\`,\r
        }}\r
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-none [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-blue-600 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-600 [&::-webkit-slider-thumb]:bg-white focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-blue-600/25"\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};