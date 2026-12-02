var e=`export interface BulletChartProps {\r
  readonly label: string;\r
  readonly value: number;\r
  readonly target: number;\r
  readonly max: number;\r
  /** Upper ends of the qualitative bands, low to high, e.g. [50, 75] for poor / fair / good. */\r
  readonly bands: readonly number[];\r
  readonly format?: (value: number) => string;\r
  readonly targetLabel?: (target: string) => string;\r
}\r
\r
const BAND_TONES = ["bg-slate-300", "bg-slate-200", "bg-slate-100"];\r
\r
/**\r
 * Bullet chart: a compact bar for one measure against a target line and grey bands for\r
 * poor, fair and good. Several stack neatly in a dashboard, and the value and target are\r
 * written as text beside the bar.\r
 */\r
export function BulletChart({\r
  label,\r
  value,\r
  target,\r
  max,\r
  bands,\r
  format = (n) => n.toLocaleString("ko-KR"),\r
  targetLabel = (text) => \`목표 \${text}\`,\r
}: BulletChartProps) {\r
  const percent = (n: number) => \`\${Math.min(Math.max(n / max, 0), 1) * 100}%\`;\r
  const edges = [...bands, max];\r
  return (\r
    <div\r
      role="meter"\r
      aria-label={label}\r
      aria-valuemin={0}\r
      aria-valuemax={max}\r
      aria-valuenow={value}\r
      aria-valuetext={\`\${format(value)}, \${targetLabel(format(target))}\`}\r
      className="grid grid-cols-[4.5rem_1fr] items-center gap-2 text-xs"\r
    >\r
      <span className="text-slate-700">{label}</span>\r
      <span className="grid gap-1">\r
        <span aria-hidden="true" className="relative h-5 overflow-hidden rounded">\r
          {edges.map((edge, index) => {\r
            const from = index === 0 ? 0 : (edges[index - 1] ?? 0);\r
            return (\r
              <span\r
                key={edge}\r
                className={\`absolute inset-y-0 \${BAND_TONES[index] ?? "bg-slate-100"}\`}\r
                style={{ left: percent(from), width: \`calc(\${percent(edge)} - \${percent(from)})\` }}\r
              />\r
            );\r
          })}\r
          <span\r
            className="absolute inset-y-1.5 left-0 z-10 rounded-r-sm bg-blue-700 transition-[width] duration-500 motion-reduce:transition-none"\r
            style={{ width: percent(value) }}\r
          />\r
          <span\r
            className="absolute inset-y-0.5 z-20 w-0.5 bg-slate-900"\r
            style={{ left: percent(target) }}\r
          />\r
        </span>\r
        <span className="flex justify-between text-slate-600 tabular-nums">\r
          <b className="text-slate-900">{format(value)}</b>\r
          <span>{targetLabel(format(target))}</span>\r
        </span>\r
      </span>\r
    </div>\r
  );\r
}\r
`;export{e as default};