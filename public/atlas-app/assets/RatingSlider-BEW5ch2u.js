var e=`import { useId } from "react";\r
\r
export interface RatingSliderProps {\r
  readonly label: string;\r
  readonly value: number;\r
  readonly onChange: (value: number) => void;\r
  readonly min?: number;\r
  readonly max?: number;\r
  readonly lowLabel: string;\r
  readonly highLabel: string;\r
  readonly format?: (value: number) => string;\r
}\r
\r
/**\r
 * Score on a native range input with the current value shown above the thumb and the\r
 * end meanings under the track. Arrow keys step by one, and the value text is what\r
 * screen readers announce.\r
 */\r
export function RatingSlider({\r
  label,\r
  value,\r
  onChange,\r
  min = 0,\r
  max = 10,\r
  lowLabel,\r
  highLabel,\r
  format = (score) => \`\${score}점\`,\r
}: RatingSliderProps) {\r
  const id = useId();\r
  const percent = ((value - min) / (max - min)) * 100;\r
  return (\r
    <div className="grid gap-2">\r
      <label htmlFor={id} className="text-sm font-semibold text-slate-900">\r
        {label}\r
      </label>\r
      <div className="relative pt-7">\r
        <span\r
          aria-hidden="true"\r
          className="absolute top-0 -translate-x-1/2 rounded-md bg-slate-900 px-1.5 py-0.5 text-xs font-semibold text-white tabular-nums"\r
          style={{ left: \`calc(\${percent}% + \${(50 - percent) * 0.2}px)\` }}\r
        >\r
          {format(value)}\r
        </span>\r
        <input\r
          id={id}\r
          type="range"\r
          min={min}\r
          max={max}\r
          step={1}\r
          value={value}\r
          aria-valuetext={format(value)}\r
          onChange={(event) => onChange(Number(event.target.value))}\r
          className="w-full accent-blue-600"\r
        />\r
      </div>\r
      <p className="flex justify-between text-xs text-slate-500">\r
        <span>{lowLabel}</span>\r
        <span>{highLabel}</span>\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};