var e=`import { useId } from "react";\r
\r
export interface TrackingStep {\r
  readonly label: string;\r
  /** When it happened; empty for steps still ahead. */\r
  readonly time?: string;\r
}\r
\r
export interface OrderTrackingProps {\r
  readonly steps: readonly TrackingStep[];\r
  /** Index of the latest step that has happened. */\r
  readonly current: number;\r
  readonly eta: string;\r
  readonly carrier: string;\r
  readonly trackingNumber: string;\r
  readonly onCopy: (trackingNumber: string) => void;\r
  readonly copyLabel?: string;\r
  readonly currentLabel?: string;\r
}\r
\r
/**\r
 * Delivery progress as an ordered list: steps that happened keep their time, the\r
 * current one is marked as the current step, and the expected arrival and tracking\r
 * number sit above so they can be read and copied.\r
 */\r
export function OrderTracking({\r
  steps,\r
  current,\r
  eta,\r
  carrier,\r
  trackingNumber,\r
  onCopy,\r
  copyLabel = "운송장 번호 복사",\r
  currentLabel = "지금 단계",\r
}: OrderTrackingProps) {\r
  const id = useId();\r
  return (\r
    <section aria-labelledby={id} className="grid gap-3 text-sm">\r
      <h3 id={id} className="text-base font-bold text-slate-900">\r
        {eta}\r
      </h3>\r
      <p className="flex items-center justify-between text-xs text-slate-600">\r
        <span className="tabular-nums">\r
          {carrier} {trackingNumber}\r
        </span>\r
        <button type="button" onClick={() => onCopy(trackingNumber)} className="underline">\r
          {copyLabel}\r
        </button>\r
      </p>\r
      <ol className="grid gap-0">\r
        {steps.map((step, index) => {\r
          const done = index <= current;\r
          return (\r
            <li\r
              key={step.label}\r
              aria-current={index === current ? "step" : undefined}\r
              className="relative flex gap-3 pb-3 last:pb-0"\r
            >\r
              <span aria-hidden="true" className="relative flex flex-col items-center">\r
                <span\r
                  className={\`size-3 rounded-full border-2 \${index === current ? "border-blue-700 bg-white ring-4 ring-blue-100" : done ? "border-blue-700 bg-blue-700" : "border-slate-300 bg-white"}\`}\r
                />\r
                {index < steps.length - 1 ? (\r
                  <span\r
                    className={\`w-0.5 flex-1 \${index < current ? "bg-blue-700" : "bg-slate-200"}\`}\r
                  />\r
                ) : null}\r
              </span>\r
              <span className="-mt-0.5">\r
                <span className={done ? "font-medium text-slate-900" : "text-slate-400"}>\r
                  {step.label}\r
                </span>\r
                {index === current ? <span className="sr-only"> ({currentLabel})</span> : null}\r
                {done && step.time ? (\r
                  <span className="block text-xs text-slate-500 tabular-nums">{step.time}</span>\r
                ) : null}\r
              </span>\r
            </li>\r
          );\r
        })}\r
      </ol>\r
    </section>\r
  );\r
}\r
`;export{e as default};