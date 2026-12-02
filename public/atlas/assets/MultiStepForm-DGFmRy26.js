var e=`import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";\r
\r
export interface FormStep {\r
  readonly id: string;\r
  readonly title: string;\r
  readonly content: ReactNode;\r
  /** Return false to stay on the step (show the field errors yourself). */\r
  readonly validate?: () => boolean;\r
}\r
\r
export interface MultiStepFormProps {\r
  readonly steps: readonly FormStep[];\r
  readonly onComplete: () => void;\r
  readonly prevLabel?: string;\r
  readonly nextLabel?: string;\r
  readonly submitLabel?: string;\r
  /** Progress text, e.g. (current, total) => \`\${current}/\${total}단계\`. */\r
  readonly progressLabel?: (current: number, total: number) => string;\r
}\r
\r
/**\r
 * Splits a long form into steps with a progress list, 이전/다음 buttons and one submit\r
 * at the end. Moving between steps keeps what was typed and moves focus to the new\r
 * step's heading so screen reader users hear where they are.\r
 */\r
export function MultiStepForm({\r
  steps,\r
  onComplete,\r
  prevLabel = "이전",\r
  nextLabel = "다음",\r
  submitLabel = "완료",\r
  progressLabel = (current, total) => \`\${current}/\${total}단계\`,\r
}: MultiStepFormProps) {\r
  const [index, setIndex] = useState(0);\r
  const headingRef = useRef<HTMLHeadingElement>(null);\r
  const movedRef = useRef(false);\r
  const step = steps[index]!;\r
  const last = index === steps.length - 1;\r
\r
  useEffect(() => {\r
    if (movedRef.current) headingRef.current?.focus();\r
  }, [index]);\r
\r
  function go(next: number) {\r
    movedRef.current = true;\r
    setIndex(next);\r
  }\r
\r
  function handleSubmit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    if (step.validate && !step.validate()) return;\r
    if (last) onComplete();\r
    else go(index + 1);\r
  }\r
\r
  return (\r
    <form noValidate onSubmit={handleSubmit} className="space-y-4">\r
      <ol className="flex gap-1.5" aria-label={progressLabel(index + 1, steps.length)}>\r
        {steps.map((item, itemIndex) => (\r
          <li\r
            key={item.id}\r
            aria-current={itemIndex === index ? "step" : undefined}\r
            className={\`h-1 flex-1 rounded-full \${itemIndex <= index ? "bg-blue-600" : "bg-slate-200"}\`}\r
          >\r
            <span className="sr-only">{item.title}</span>\r
          </li>\r
        ))}\r
      </ol>\r
      <div>\r
        <p className="text-xs text-slate-500">{progressLabel(index + 1, steps.length)}</p>\r
        <h3\r
          ref={headingRef}\r
          tabIndex={-1}\r
          className="text-base font-semibold text-slate-900 focus:outline-none"\r
        >\r
          {step.title}\r
        </h3>\r
      </div>\r
      <div>{step.content}</div>\r
      <div className="flex justify-between gap-2">\r
        {index > 0 ? (\r
          <button\r
            type="button"\r
            onClick={() => go(index - 1)}\r
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
          >\r
            {prevLabel}\r
          </button>\r
        ) : (\r
          <span />\r
        )}\r
        <button\r
          type="submit"\r
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
        >\r
          {last ? submitLabel : nextLabel}\r
        </button>\r
      </div>\r
    </form>\r
  );\r
}\r
`;export{e as default};