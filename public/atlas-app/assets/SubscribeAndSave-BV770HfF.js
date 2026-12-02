var e=`import { useId, useState } from "react";\r
\r
export interface SubscribeAndSaveLabels {\r
  readonly once: string;\r
  readonly subscribe: string;\r
  /** e.g. (rate) => \`\${rate}% 할인\`. */\r
  readonly discount: (rate: number) => string;\r
  readonly every: string;\r
  /** Name of an interval option, e.g. (weeks) => \`\${weeks}주\`. */\r
  readonly weeks: (weeks: number) => string;\r
  readonly schedule: (dates: readonly string[]) => string;\r
  /** Cost over four weeks, e.g. (total) => \`4주에 \${total}\`. */\r
  readonly perFourWeeks: (total: string) => string;\r
  readonly terms: string;\r
  readonly buyOnce: (price: string) => string;\r
  readonly start: (price: string) => string;\r
  readonly dateText: (date: { month: number; day: number; weekday: number }) => string;\r
}\r
\r
export interface SubscribeAndSaveProps {\r
  readonly price: number;\r
  /** Percent off each subscription delivery. */\r
  readonly discountRate: number;\r
  readonly intervals: readonly number[];\r
  readonly initialWeeks: number;\r
  /** Starts on the one-time purchase unless set; never pre-select a subscription silently. */\r
  readonly initialSubscribed?: boolean;\r
  /** "YYYY-MM-DD" of the first delivery. */\r
  readonly firstDelivery: string;\r
  readonly labels: SubscribeAndSaveLabels;\r
  readonly format?: (value: number) => string;\r
  readonly onConfirm?: (choice: { weeks: number | null }) => void;\r
}\r
\r
/** First \`count\` delivery dates, \`weeks\` apart. */\r
export function deliveryDates(first: string, weeks: number, count = 3) {\r
  const [year = 0, month = 1, day = 1] = first.split("-").map(Number);\r
  return Array.from({ length: count }, (_, index) => {\r
    const date = new Date(Date.UTC(year, month - 1, day + index * weeks * 7));\r
    return { month: date.getUTCMonth() + 1, day: date.getUTCDate(), weekday: date.getUTCDay() };\r
  });\r
}\r
\r
/**\r
 * One-time purchase or subscription side by side, with the saving written next to each\r
 * price. Choosing a delivery interval updates the next delivery dates and the cost over four\r
 * weeks at once, and the skip and cancel terms sit above the button, not after it.\r
 */\r
export function SubscribeAndSave({\r
  price,\r
  discountRate,\r
  intervals,\r
  initialWeeks,\r
  initialSubscribed = false,\r
  firstDelivery,\r
  labels,\r
  format = (value) => \`\${value.toLocaleString("ko-KR")}원\`,\r
  onConfirm,\r
}: SubscribeAndSaveProps) {\r
  const id = useId();\r
  const [subscribed, setSubscribed] = useState(initialSubscribed);\r
  const [weeks, setWeeks] = useState(initialWeeks);\r
  const subscriptionPrice = Math.round((price * (100 - discountRate)) / 100 / 100) * 100;\r
  const dates = deliveryDates(firstDelivery, weeks).map(labels.dateText);\r
  const card =\r
    "flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-slate-300 px-3 py-1.5 has-checked:border-slate-900 has-checked:ring-1 has-checked:ring-slate-900 has-focus-visible:ring-2 has-focus-visible:ring-blue-600";\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      <label className={card}>\r
        <input\r
          type="radio"\r
          name={\`\${id}-mode\`}\r
          checked={!subscribed}\r
          onChange={() => setSubscribed(false)}\r
          className="sr-only"\r
        />\r
        <span className="font-medium text-slate-900">{labels.once}</span>\r
        <span className="text-slate-700 tabular-nums">{format(price)}</span>\r
      </label>\r
      <label className={card}>\r
        <input\r
          type="radio"\r
          name={\`\${id}-mode\`}\r
          checked={subscribed}\r
          onChange={() => setSubscribed(true)}\r
          className="sr-only"\r
        />\r
        <span className="font-medium text-slate-900">{labels.subscribe}</span>\r
        <span className="text-right tabular-nums">\r
          <span className="font-semibold text-slate-900">{format(subscriptionPrice)}</span>{" "}\r
          <span className="text-xs text-rose-600">{labels.discount(discountRate)}</span>\r
        </span>\r
      </label>\r
\r
      {subscribed ? (\r
        <fieldset className="space-y-1.5 rounded-lg bg-slate-50 p-2">\r
          <legend className="sr-only">{labels.every}</legend>\r
          <div className="flex items-center gap-2">\r
            <span aria-hidden="true" className="text-xs text-slate-500">\r
              {labels.every}\r
            </span>\r
            <div className="flex gap-1">\r
              {intervals.map((option) => (\r
                <label\r
                  key={option}\r
                  className="cursor-pointer rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-xs has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
                >\r
                  <input\r
                    type="radio"\r
                    name={\`\${id}-weeks\`}\r
                    checked={option === weeks}\r
                    onChange={() => setWeeks(option)}\r
                    className="sr-only"\r
                  />\r
                  {labels.weeks(option)}\r
                </label>\r
              ))}\r
            </div>\r
            <span className="ml-auto text-xs text-slate-500 tabular-nums">\r
              {labels.perFourWeeks(format((subscriptionPrice * 4) / weeks))}\r
            </span>\r
          </div>\r
          <p role="status" className="text-xs text-slate-700">\r
            {labels.schedule(dates)}\r
          </p>\r
          <p className="text-xs text-slate-500">{labels.terms}</p>\r
        </fieldset>\r
      ) : null}\r
\r
      <button\r
        type="button"\r
        onClick={() => onConfirm?.({ weeks: subscribed ? weeks : null })}\r
        className="w-full rounded-lg bg-slate-900 py-2.5 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"\r
      >\r
        {subscribed ? labels.start(format(subscriptionPrice)) : labels.buyOnce(format(price))}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};