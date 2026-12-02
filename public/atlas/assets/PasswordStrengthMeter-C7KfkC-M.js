var e=`export interface PasswordStrengthMeterProps {\r
  /** 0 (empty) to 4 (very strong). */\r
  readonly score: 0 | 1 | 2 | 3 | 4;\r
  /** Words for scores 1–4, e.g. ["약함", "보통", "강함", "아주 강함"]. */\r
  readonly labels: readonly [string, string, string, string];\r
  /** Short tip for improving it, shown under the bars. */\r
  readonly hint?: string;\r
  readonly title?: string;\r
}\r
\r
const colors = ["bg-rose-500", "bg-amber-500", "bg-emerald-500", "bg-emerald-600"] as const;\r
\r
/**\r
 * Four bars plus a word for how strong the password is. The word, not the colour, carries\r
 * the result, and it is announced politely as it changes. Compute the score with a real\r
 * estimator (e.g. zxcvbn); simple rules are easy to game.\r
 */\r
export function PasswordStrengthMeter({\r
  score,\r
  labels,\r
  hint,\r
  title = "비밀번호 강도",\r
}: PasswordStrengthMeterProps) {\r
  return (\r
    <div className="space-y-1.5">\r
      <div aria-hidden="true" className="grid grid-cols-4 gap-1">\r
        {[1, 2, 3, 4].map((step) => (\r
          <span\r
            key={step}\r
            className={\`h-1.5 rounded-full transition-colors duration-200 motion-reduce:transition-none \${score >= step ? colors[score - 1] : "bg-slate-200"}\`}\r
          />\r
        ))}\r
      </div>\r
      <p aria-live="polite" className="flex justify-between text-xs">\r
        <span className="text-slate-500">{title}</span>\r
        <span className="font-medium text-slate-800">{score > 0 ? labels[score - 1] : ""}</span>\r
      </p>\r
      {hint ? <p className="text-xs text-slate-500">{hint}</p> : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};