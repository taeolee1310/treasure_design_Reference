var e=`export interface FreeShippingProgressProps {\r
  readonly total: number;\r
  readonly threshold: number;\r
  readonly format?: (value: number) => string;\r
  readonly labels?: {\r
    readonly left: (amount: string) => string;\r
    readonly done: string;\r
    readonly bar: string;\r
  };\r
}\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
const DEFAULT_LABELS = {\r
  left: (amount: string) => \`무료배송까지 \${amount} 남았어요\`,\r
  done: "무료배송이 적용됐어요",\r
  bar: "무료배송까지",\r
};\r
\r
/**\r
 * Progress toward the free-shipping minimum: the amount still needed in words and a\r
 * bar for the same thing. Once reached, it says so plainly.\r
 */\r
export function FreeShippingProgress({\r
  total,\r
  threshold,\r
  format = won,\r
  labels = DEFAULT_LABELS,\r
}: FreeShippingProgressProps) {\r
  const done = total >= threshold;\r
  return (\r
    <div className="grid gap-1.5">\r
      <p\r
        aria-live="polite"\r
        aria-atomic="true"\r
        className={\`text-sm font-semibold tabular-nums \${done ? "text-emerald-700" : "text-slate-800"}\`}\r
      >\r
        {done ? labels.done : labels.left(format(threshold - total))}\r
      </p>\r
      <progress\r
        value={Math.min(total, threshold)}\r
        max={threshold}\r
        aria-label={labels.bar}\r
        className="h-2 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-emerald-500 [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-emerald-500 motion-safe:[&::-webkit-progress-value]:transition-[width]"\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};