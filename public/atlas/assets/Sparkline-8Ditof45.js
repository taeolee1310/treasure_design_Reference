var e=`export interface SparklineProps {\r
  readonly values: readonly number[];\r
  /** What the line shows, e.g. "최근 7일 방문 추이, 120에서 180으로 증가". */\r
  readonly label: string;\r
  readonly width?: number;\r
  readonly height?: number;\r
}\r
\r
/**\r
 * Word-sized line for a trend inside a card or table row: no axes, no grid, just the\r
 * shape and a dot on the latest value. The line is an image with a text description;\r
 * put the exact latest value next to it as text.\r
 */\r
export function Sparkline({ values, label, width = 80, height = 24 }: SparklineProps) {\r
  const min = Math.min(...values);\r
  const max = Math.max(...values);\r
  const span = max - min || 1;\r
  const x = (index: number) => 2 + (index / Math.max(values.length - 1, 1)) * (width - 4);\r
  const y = (value: number) => 2 + (1 - (value - min) / span) * (height - 4);\r
  const last = values.length - 1;\r
  return (\r
    <svg\r
      role="img"\r
      aria-label={label}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      width={width}\r
      height={height}\r
      className="overflow-visible"\r
    >\r
      <polyline\r
        points={values.map((value, index) => \`\${x(index)},\${y(value)}\`).join(" ")}\r
        fill="none"\r
        strokeWidth={1.5}\r
        strokeLinejoin="round"\r
        strokeLinecap="round"\r
        className="stroke-blue-600"\r
      />\r
      <circle cx={x(last)} cy={y(values[last] ?? 0)} r={2} className="fill-blue-600" />\r
    </svg>\r
  );\r
}\r
`;export{e as default};