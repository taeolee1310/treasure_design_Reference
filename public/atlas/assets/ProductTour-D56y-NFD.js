var e=`import { useEffect, useId, useRef, type ReactNode } from "react";\r
\r
export interface TourStopProps {\r
  /** True for the stop currently shown. */\r
  readonly active: boolean;\r
  readonly step: number;\r
  readonly total: number;\r
  readonly title: string;\r
  readonly body: string;\r
  readonly onNext: () => void;\r
  readonly onPrev: () => void;\r
  readonly onSkip: () => void;\r
  readonly children: ReactNode;\r
  readonly align?: "start" | "end";\r
  readonly labels?: {\r
    readonly prev: string;\r
    readonly next: string;\r
    readonly done: string;\r
    readonly skip: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = { prev: "이전", next: "다음", done: "마치기", skip: "건너뛰기" };\r
\r
/**\r
 * One stop of a guided tour: it spotlights its control and explains it, with the step\r
 * count, 이전 / 다음 and 건너뛰기. Wrap each control the tour visits; the parent keeps the\r
 * current step. Focus moves to the stop's buttons, and Escape skips the tour.\r
 */\r
export function TourStop({\r
  active,\r
  step,\r
  total,\r
  title,\r
  body,\r
  onNext,\r
  onPrev,\r
  onSkip,\r
  children,\r
  align = "start",\r
  labels = DEFAULT_LABELS,\r
}: TourStopProps) {\r
  const id = useId();\r
  const nextRef = useRef<HTMLButtonElement>(null);\r
  const last = step === total;\r
\r
  useEffect(() => {\r
    if (active) nextRef.current?.focus();\r
  }, [active]);\r
\r
  return (\r
    <span className="relative inline-flex">\r
      {children}\r
      {active ? (\r
        <>\r
          <span\r
            aria-hidden="true"\r
            className="pointer-events-none absolute -inset-1 rounded-xl ring-2 ring-white shadow-[0_0_0_9999px_rgba(15,23,42,0.55)]"\r
          />\r
          <span\r
            role="dialog"\r
            aria-labelledby={id}\r
            onKeyDown={(event) => {\r
              if (event.key === "Escape") onSkip();\r
            }}\r
            className={\`absolute top-full z-10 mt-3 w-56 rounded-xl bg-white p-3 text-left shadow-xl \${align === "end" ? "right-0" : "left-0"}\`}\r
          >\r
            <span className="flex items-center justify-between text-xs text-slate-500">\r
              <span>\r
                {step} / {total}\r
              </span>\r
              <button type="button" onClick={onSkip} className="rounded px-1 hover:bg-slate-100">\r
                {labels.skip}\r
              </button>\r
            </span>\r
            <span id={id} className="mt-1 block text-sm font-semibold text-slate-900">\r
              {title}\r
            </span>\r
            <span className="mt-0.5 block text-xs text-slate-600">{body}</span>\r
            <span className="mt-3 flex justify-end gap-1">\r
              {step > 1 ? (\r
                <button\r
                  type="button"\r
                  onClick={onPrev}\r
                  className="rounded-md border border-slate-200 px-2 py-1 text-xs"\r
                >\r
                  {labels.prev}\r
                </button>\r
              ) : null}\r
              <button\r
                ref={nextRef}\r
                type="button"\r
                onClick={onNext}\r
                className="rounded-md bg-slate-900 px-3 py-1 text-xs font-semibold text-white"\r
              >\r
                {last ? labels.done : labels.next}\r
              </button>\r
            </span>\r
          </span>\r
        </>\r
      ) : null}\r
    </span>\r
  );\r
}\r
`;export{e as default};