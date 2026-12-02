var e=`import { useId, useState } from "react";\r
\r
export interface ThumbsFeedbackProps {\r
  readonly question: string;\r
  readonly yesLabel?: string;\r
  readonly noLabel?: string;\r
  readonly thanks?: string;\r
  readonly sendLabel?: string;\r
  /** Reasons offered after a "no". */\r
  readonly reasons: readonly string[];\r
  readonly onSubmit: (result: { helpful: boolean; reasons: readonly string[] }) => void;\r
}\r
\r
function Thumb({ down = false }: { readonly down?: boolean }) {\r
  return (\r
    <svg\r
      viewBox="0 0 24 24"\r
      aria-hidden="true"\r
      className={\`size-4 fill-none stroke-current stroke-2 \${down ? "rotate-180" : ""}\`}\r
    >\r
      <path\r
        d="M7 11v9H4v-9h3Zm0 0 4-8c1.5 0 2.5 1 2.5 2.5V9h5a2 2 0 0 1 2 2.3l-1.2 6.5A2.5 2.5 0 0 1 16.8 20H7"\r
        strokeLinejoin="round"\r
      />\r
    </svg>\r
  );\r
}\r
\r
/**\r
 * "Was this helpful?" with yes and no. Yes thanks people right away; no asks one\r
 * optional follow-up with reason chips, so most people answer in one tap.\r
 */\r
export function ThumbsFeedback({\r
  question,\r
  yesLabel = "네",\r
  noLabel = "아니요",\r
  thanks = "의견 고마워요",\r
  sendLabel = "보내기",\r
  reasons,\r
  onSubmit,\r
}: ThumbsFeedbackProps) {\r
  const id = useId();\r
  const [step, setStep] = useState<"ask" | "why" | "done">("ask");\r
  const [picked, setPicked] = useState<readonly string[]>([]);\r
  const button =\r
    "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50";\r
\r
  return (\r
    <section aria-labelledby={id} className="rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 id={id} className="text-sm font-semibold text-slate-900">\r
        {question}\r
      </h3>\r
      {step === "ask" ? (\r
        <div className="mt-3 flex gap-2">\r
          <button\r
            type="button"\r
            className={button}\r
            onClick={() => {\r
              setStep("done");\r
              onSubmit({ helpful: true, reasons: [] });\r
            }}\r
          >\r
            <Thumb />\r
            {yesLabel}\r
          </button>\r
          <button type="button" className={button} onClick={() => setStep("why")}>\r
            <Thumb down />\r
            {noLabel}\r
          </button>\r
        </div>\r
      ) : null}\r
      {step === "why" ? (\r
        <div className="mt-3 grid gap-3">\r
          <div role="group" aria-label="이유" className="flex flex-wrap gap-1.5">\r
            {reasons.map((reason) => (\r
              <button\r
                key={reason}\r
                type="button"\r
                aria-pressed={picked.includes(reason)}\r
                onClick={() =>\r
                  setPicked((current) =>\r
                    current.includes(reason)\r
                      ? current.filter((item) => item !== reason)\r
                      : [...current, reason],\r
                  )\r
                }\r
                className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-700 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
              >\r
                {reason}\r
              </button>\r
            ))}\r
          </div>\r
          <button\r
            type="button"\r
            onClick={() => {\r
              setStep("done");\r
              onSubmit({ helpful: false, reasons: picked });\r
            }}\r
            className="justify-self-start rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white"\r
          >\r
            {sendLabel}\r
          </button>\r
        </div>\r
      ) : null}\r
      <p role="status" className="mt-2 text-sm text-emerald-700">\r
        {step === "done" ? thanks : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};