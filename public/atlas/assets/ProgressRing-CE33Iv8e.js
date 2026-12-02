var e=`export interface ProgressRingProps {\r
  /** 0–100. */\r
  readonly value: number;\r
  /** What is progressing, e.g. "사진 백업". Read as the progressbar's name. */\r
  readonly label: string;\r
  /** Outer size in px. */\r
  readonly size?: number;\r
  readonly strokeWidth?: number;\r
  /** How long the arc takes to reach a new value; match it to the update interval. */\r
  readonly smoothMs?: number;\r
}\r
\r
/**\r
 * Circular progress for tight spaces (a card corner, an upload thumbnail).\r
 *\r
 * It is a real progressbar with the current value, so the arc is not the only signal.\r
 * The percentage in the middle is hidden from screen readers to avoid reading it twice.\r
 */\r
export function ProgressRing({\r
  value,\r
  label,\r
  size = 56,\r
  strokeWidth = 5,\r
  smoothMs = 300,\r
}: ProgressRingProps) {\r
  const clamped = Math.round(Math.min(100, Math.max(0, value)));\r
  const radius = (size - strokeWidth) / 2;\r
  const circumference = 2 * Math.PI * radius;\r
\r
  return (\r
    <div\r
      role="progressbar"\r
      aria-label={label}\r
      aria-valuemin={0}\r
      aria-valuemax={100}\r
      aria-valuenow={clamped}\r
      className="relative inline-grid shrink-0 place-items-center"\r
      style={{ width: size, height: size }}\r
    >\r
      <svg\r
        viewBox={\`0 0 \${size} \${size}\`}\r
        className="absolute inset-0 -rotate-90"\r
        aria-hidden="true"\r
      >\r
        <circle\r
          cx={size / 2}\r
          cy={size / 2}\r
          r={radius}\r
          fill="none"\r
          strokeWidth={strokeWidth}\r
          className="stroke-slate-200"\r
        />\r
        <circle\r
          cx={size / 2}\r
          cy={size / 2}\r
          r={radius}\r
          fill="none"\r
          strokeWidth={strokeWidth}\r
          strokeLinecap="round"\r
          strokeDasharray={circumference}\r
          strokeDashoffset={circumference * (1 - clamped / 100)}\r
          style={{ transitionDuration: \`\${smoothMs}ms\` }}\r
          className={\`transition-[stroke-dashoffset,stroke] ease-linear motion-reduce:transition-none \${\r
            clamped === 100 ? "stroke-emerald-500" : "stroke-blue-600"\r
          }\`}\r
        />\r
      </svg>\r
      <span aria-hidden="true" className="text-xs font-semibold text-slate-900 tabular-nums">\r
        {clamped}%\r
      </span>\r
    </div>\r
  );\r
}\r
`;export{e as default};