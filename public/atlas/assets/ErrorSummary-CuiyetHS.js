var e=`import { useEffect, useId, useRef } from "react";\r
\r
export interface FieldError {\r
  /** \`id\` of the input the error belongs to. */\r
  readonly fieldId: string;\r
  readonly message: string;\r
}\r
\r
export interface ErrorSummaryProps {\r
  readonly errors: readonly FieldError[];\r
  /** Heading built from the error count, so the number is announced first. */\r
  readonly title?: (count: number) => string;\r
}\r
\r
const defaultTitle = (count: number) => \`입력한 내용 \${count}개를 확인해 주세요\`;\r
\r
/**\r
 * List of every form error above the form, shown after a failed submit.\r
 *\r
 * The summary takes focus when it appears so screen reader and keyboard users hear how\r
 * many problems there are. Each item links to its field and moves focus there.\r
 * Keep the inline message next to each field as well.\r
 */\r
export function ErrorSummary({ errors, title = defaultTitle }: ErrorSummaryProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const titleId = useId();\r
\r
  useEffect(() => {\r
    if (errors.length > 0) ref.current?.focus();\r
  }, [errors]);\r
\r
  if (errors.length === 0) return null;\r
\r
  return (\r
    <div\r
      ref={ref}\r
      role="alert"\r
      tabIndex={-1}\r
      aria-labelledby={titleId}\r
      className="rounded-xl border-2 border-rose-500 bg-rose-50 p-4 text-rose-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"\r
    >\r
      <h2 id={titleId} className="text-sm font-semibold">\r
        {title(errors.length)}\r
      </h2>\r
      <ul className="mt-2 space-y-1 text-sm">\r
        {errors.map((error) => (\r
          <li key={error.fieldId}>\r
            <a\r
              href={\`#\${error.fieldId}\`}\r
              onClick={(event) => {\r
                // Focus the field itself instead of only scrolling to it.\r
                event.preventDefault();\r
                document.getElementById(error.fieldId)?.focus();\r
              }}\r
              className="font-medium underline underline-offset-2 hover:text-rose-700"\r
            >\r
              {error.message}\r
            </a>\r
          </li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};