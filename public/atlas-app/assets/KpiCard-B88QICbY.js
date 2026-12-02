var e=`export interface KpiCardProps {\r
  readonly label: string;\r
  /** Formatted current value, e.g. "1,240만 원". */\r
  readonly value: string;\r
  /** Change against the comparison period as a ratio: 0.12 is +12%. */\r
  readonly change: number;\r
  /** What it is compared with, e.g. "지난주 대비". */\r
  readonly comparison: string;\r
  /** Which direction is good; a fall in 반품률 is good news. */\r
  readonly goodWhen?: "up" | "down";\r
  readonly changeLabels?: {\r
    readonly up: (percent: string) => string;\r
    readonly down: (percent: string) => string;\r
    readonly same: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  up: (percent: string) => \`\${percent} 증가\`,\r
  down: (percent: string) => \`\${percent} 감소\`,\r
  same: "변동 없음",\r
};\r
\r
/**\r
 * One key number with its change against a stated period. The change has an arrow, a\r
 * sign and words, and its colour says whether the change is good for this metric, so\r
 * colour is never the only cue.\r
 */\r
export function KpiCard({\r
  label,\r
  value,\r
  change,\r
  comparison,\r
  goodWhen = "up",\r
  changeLabels = DEFAULT_LABELS,\r
}: KpiCardProps) {\r
  const percent = \`\${Math.abs(Math.round(change * 1000) / 10)}%\`;\r
  const direction = change > 0 ? "up" : change < 0 ? "down" : "same";\r
  const tone =\r
    direction === "same"\r
      ? "text-slate-500"\r
      : direction === goodWhen\r
        ? "text-emerald-700"\r
        : "text-rose-700";\r
  return (\r
    <section aria-label={label} className="rounded-xl border border-slate-200 bg-white p-3">\r
      <h3 className="text-xs text-slate-600">{label}</h3>\r
      <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">{value}</p>\r
      <p className={\`mt-1 flex items-center gap-1 text-xs font-medium \${tone}\`}>\r
        <span aria-hidden="true">\r
          {direction === "up" ? "▲" : direction === "down" ? "▼" : "–"}\r
        </span>\r
        <span>\r
          {comparison} {direction === "same" ? changeLabels.same : changeLabels[direction](percent)}\r
        </span>\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};