var e=`import { useId } from "react";\r
\r
interface ProgressBarProps {\r
  readonly label: string;\r
  readonly percent: number;\r
  /**\r
   * How long the fill takes to reach a new value. Match it to how often the value\r
   * updates (e.g. every 220 ms) so the bar moves at an even speed instead of jumping.\r
   */\r
  readonly smoothMs?: number;\r
}\r
\r
/**\r
 * Determinate progress. The native <progress> element carries the value for assistive\r
 * technology; the visible fill is a scaled bar so it can glide between updates.\r
 */\r
export function ProgressBar({ label, percent, smoothMs = 300 }: ProgressBarProps) {\r
  const id = useId();\r
  const value = Math.min(100, Math.max(0, Number.isFinite(percent) ? percent : 0));\r
  return (\r
    <div className="grid gap-2 text-sm text-slate-700">\r
      <div className="flex justify-between gap-3">\r
        <label htmlFor={id} className="font-medium">\r
          {label}\r
        </label>\r
        <span aria-hidden="true" className="tabular-nums">\r
          {Math.round(value)}%\r
        </span>\r
      </div>\r
      <progress id={id} value={value} max={100} className="sr-only" />\r
      <div aria-hidden="true" className="h-2 w-full overflow-hidden rounded-full bg-slate-200">\r
        <div\r
          className="h-full origin-left rounded-full bg-blue-700 transition-transform ease-linear motion-reduce:transition-none"\r
          style={{ transform: \`scaleX(\${value / 100})\`, transitionDuration: \`\${smoothMs}ms\` }}\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};