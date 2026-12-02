var e=`export interface StepperProps {\r
  readonly steps: readonly string[];\r
  /** Index of the current step. */\r
  readonly current: number;\r
  readonly label?: string;\r
  readonly doneLabel?: string;\r
}\r
\r
/**\r
 * Shows where the user is in a fixed sequence (cart → shipping → payment → done).\r
 * An ordered list: finished steps get a check mark and "(완료)" for screen readers, the\r
 * current one has aria-current="step". It only shows progress; it is not navigation.\r
 */\r
export function Stepper({ steps, current, label = "진행 단계", doneLabel = "완료" }: StepperProps) {\r
  return (\r
    <ol aria-label={label} className="flex w-full items-start">\r
      {steps.map((step, index) => {\r
        const done = index < current;\r
        const active = index === current;\r
        return (\r
          <li\r
            key={step}\r
            aria-current={active ? "step" : undefined}\r
            className="relative flex flex-1 flex-col items-center gap-1.5 text-center text-xs"\r
          >\r
            {index > 0 ? (\r
              <span\r
                aria-hidden="true"\r
                className={\`absolute top-3.5 right-1/2 left-[-50%] h-0.5 \${index <= current ? "bg-blue-600" : "bg-slate-200"}\`}\r
              />\r
            ) : null}\r
            <span\r
              aria-hidden="true"\r
              className={\`relative grid size-7 place-items-center rounded-full border-2 text-xs font-semibold \${\r
                done\r
                  ? "border-blue-600 bg-blue-600 text-white"\r
                  : active\r
                    ? "border-blue-600 bg-white text-blue-700"\r
                    : "border-slate-300 bg-white text-slate-400"\r
              }\`}\r
            >\r
              {done ? "✓" : index + 1}\r
            </span>\r
            <span\r
              className={\r
                active ? "font-semibold text-slate-900" : done ? "text-slate-700" : "text-slate-400"\r
              }\r
            >\r
              {step}\r
              {done ? <span className="sr-only"> ({doneLabel})</span> : null}\r
            </span>\r
          </li>\r
        );\r
      })}\r
    </ol>\r
  );\r
}\r
`;export{e as default};