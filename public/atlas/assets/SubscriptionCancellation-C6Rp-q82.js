var e=`import { useId, useState } from "react";\r
\r
export interface SubscriptionCancellationProps {\r
  readonly plan: string;\r
  /** The last day already paid for, already formatted. */\r
  readonly paidUntil: string;\r
  /** What stops after that day, one line each. */\r
  readonly endings: readonly string[];\r
  readonly reasons: readonly string[];\r
  readonly onCancel: (reason: string | null) => void;\r
  readonly onPause: () => void;\r
  readonly labels?: {\r
    readonly title: (plan: string) => string;\r
    readonly until: (date: string) => string;\r
    readonly reasonLegend: string;\r
    readonly cancel: string;\r
    readonly pause: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  title: (plan: string) => \`\${plan} 구독을 해지할까요?\`,\r
  until: (date: string) => \`\${date}까지는 지금처럼 쓸 수 있어요\`,\r
  reasonLegend: "해지하는 이유 (선택)",\r
  cancel: "해지하기",\r
  pause: "한 달 쉬기",\r
};\r
\r
/**\r
 * Cancelling in one screen: when access ends, what stops, an optional reason and a pause\r
 * offered as an equal choice, not a wall between the person and the cancel button.\r
 */\r
export function SubscriptionCancellation({\r
  plan,\r
  paidUntil,\r
  endings,\r
  reasons,\r
  onCancel,\r
  onPause,\r
  labels = DEFAULT_LABELS,\r
}: SubscriptionCancellationProps) {\r
  const name = useId();\r
  const [reason, setReason] = useState<string | null>(null);\r
  return (\r
    <section className="grid gap-3 text-sm">\r
      <h3 className="font-semibold text-slate-900">{labels.title(plan)}</h3>\r
      <p className="rounded-lg bg-slate-100 px-3 py-2 text-slate-700">{labels.until(paidUntil)}</p>\r
      <ul className="grid list-disc gap-1 pl-5 text-slate-600">\r
        {endings.map((line) => (\r
          <li key={line}>{line}</li>\r
        ))}\r
      </ul>\r
      <fieldset className="grid gap-1">\r
        <legend className="mb-1 text-xs text-slate-500">{labels.reasonLegend}</legend>\r
        {reasons.map((option) => (\r
          <label key={option} className="flex items-center gap-2 text-slate-700">\r
            <input\r
              type="radio"\r
              name={name}\r
              checked={reason === option}\r
              onChange={() => setReason(option)}\r
            />\r
            {option}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid grid-cols-2 gap-2">\r
        <button\r
          type="button"\r
          onClick={onPause}\r
          className="rounded-lg border border-slate-300 px-3 py-2 font-medium text-slate-700"\r
        >\r
          {labels.pause}\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => onCancel(reason)}\r
          className="rounded-lg bg-slate-900 px-3 py-2 font-medium text-white"\r
        >\r
          {labels.cancel}\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};