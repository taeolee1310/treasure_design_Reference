var e=`export interface GaugeProps {\r
  readonly value: number;\r
  readonly min?: number;\r
  readonly max: number;\r
  /** Optional reference mark on the scale, e.g. a goal. */\r
  readonly target?: number;\r
  /** Accessible name, e.g. "오늘 걸음 수". */\r
  readonly label: string;\r
  readonly format?: (value: number) => string;\r
  readonly targetLabel?: (target: string) => string;\r
}\r
\r
const ARC = "M 20 100 A 80 80 0 0 1 180 100";\r
\r
/**\r
 * Half-circle meter for one value on a bounded scale, with an optional target mark.\r
 * It is a role="meter" with the value as text, so the number never depends on reading\r
 * the arc. The filled arc eases to a new value.\r
 */\r
export function Gauge({\r
  value,\r
  min = 0,\r
  max,\r
  target,\r
  label,\r
  format = (n) => n.toLocaleString("ko-KR"),\r
  targetLabel = (text) => \`목표 \${text}\`,\r
}: GaugeProps) {\r
  const ratio = Math.min(Math.max((value - min) / (max - min), 0), 1);\r
  const targetRatio =\r
    target === undefined ? null : Math.min(Math.max((target - min) / (max - min), 0), 1);\r
  const angle = (r: number) => Math.PI * (1 - r);\r
  return (\r
    <div\r
      role="meter"\r
      aria-label={label}\r
      aria-valuemin={min}\r
      aria-valuemax={max}\r
      aria-valuenow={value}\r
      aria-valuetext={\`\${format(value)} / \${format(max)}\`}\r
      className="relative w-48"\r
    >\r
      <svg viewBox="0 0 200 112" aria-hidden="true" className="w-full">\r
        <path\r
          d={ARC}\r
          fill="none"\r
          strokeWidth={14}\r
          strokeLinecap="round"\r
          className="stroke-slate-200"\r
        />\r
        <path\r
          d={ARC}\r
          fill="none"\r
          strokeWidth={14}\r
          strokeLinecap="round"\r
          pathLength={100}\r
          strokeDasharray={\`\${ratio * 100} 100\`}\r
          className="stroke-blue-600 transition-[stroke-dasharray] duration-500 motion-reduce:transition-none"\r
        />\r
        {targetRatio !== null ? (\r
          <line\r
            x1={100 + 64 * Math.cos(angle(targetRatio))}\r
            y1={100 - 64 * Math.sin(angle(targetRatio))}\r
            x2={100 + 96 * Math.cos(angle(targetRatio))}\r
            y2={100 - 96 * Math.sin(angle(targetRatio))}\r
            strokeWidth={2.5}\r
            className="stroke-slate-900"\r
          />\r
        ) : null}\r
      </svg>\r
      <p className="absolute inset-x-0 bottom-0 text-center leading-tight">\r
        <span className="block text-xl font-bold text-slate-900 tabular-nums">{format(value)}</span>\r
        <span className="text-xs text-slate-500 tabular-nums">\r
          {format(min)}~{format(max)}\r
          {target !== undefined ? \` · \${targetLabel(format(target))}\` : ""}\r
        </span>\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};