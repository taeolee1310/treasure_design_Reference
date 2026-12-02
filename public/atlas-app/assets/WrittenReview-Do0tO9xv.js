var e=`import { useId, useState, type FormEvent } from "react";\r
\r
export interface WrittenReviewProps {\r
  readonly onSubmit: (review: { stars: number; body: string }) => void;\r
  readonly minLength?: number;\r
  readonly maxLength?: number;\r
  readonly placeholder?: string;\r
  readonly labels?: {\r
    readonly stars: string;\r
    readonly body: string;\r
    readonly submit: string;\r
    readonly needStars: string;\r
    readonly hint: (min: number) => string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  stars: "별점",\r
  body: "후기",\r
  submit: "후기 올리기",\r
  needStars: "별점을 골라 주세요",\r
  hint: (min: number) => \`\${min}자 이상 써 주세요\`,\r
};\r
\r
/**\r
 * Review form with stars and text. The length rule and the character count are visible\r
 * while typing, and the form checks on submit, pointing to the first problem instead\r
 * of disabling the button.\r
 */\r
export function WrittenReview({\r
  onSubmit,\r
  minLength = 10,\r
  maxLength = 300,\r
  placeholder,\r
  labels = DEFAULT_LABELS,\r
}: WrittenReviewProps) {\r
  const id = useId();\r
  const [stars, setStars] = useState(0);\r
  const [body, setBody] = useState("");\r
  const [tried, setTried] = useState(false);\r
  const starsMissing = tried && stars === 0;\r
  const tooShort = tried && body.trim().length < minLength;\r
\r
  function submit(event: FormEvent) {\r
    event.preventDefault();\r
    setTried(true);\r
    if (stars === 0) {\r
      document.getElementById(\`\${id}-star-1\`)?.focus();\r
      return;\r
    }\r
    if (body.trim().length < minLength) {\r
      document.getElementById(\`\${id}-body\`)?.focus();\r
      return;\r
    }\r
    onSubmit({ stars, body: body.trim() });\r
  }\r
\r
  return (\r
    <form onSubmit={submit} noValidate className="grid gap-3">\r
      <fieldset aria-describedby={starsMissing ? \`\${id}-stars-error\` : undefined}>\r
        <legend className="text-sm font-medium text-slate-900">{labels.stars}</legend>\r
        <div className="mt-1 flex">\r
          {[1, 2, 3, 4, 5].map((score) => (\r
            <label key={score} className="cursor-pointer">\r
              <input\r
                id={\`\${id}-star-\${score}\`}\r
                type="radio"\r
                name={\`\${id}-stars\`}\r
                checked={stars === score}\r
                onChange={() => setStars(score)}\r
                aria-label={\`\${score}점\`}\r
                className="peer sr-only"\r
              />\r
              <span\r
                aria-hidden="true"\r
                className={\`block rounded px-0.5 text-2xl leading-none peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 \${score <= stars ? "text-amber-400" : "text-slate-200"}\`}\r
              >\r
                ★\r
              </span>\r
            </label>\r
          ))}\r
        </div>\r
        <p id={\`\${id}-stars-error\`} className="h-4 text-xs text-rose-600">\r
          {starsMissing ? labels.needStars : ""}\r
        </p>\r
      </fieldset>\r
      <div className="grid gap-1">\r
        <label htmlFor={\`\${id}-body\`} className="text-sm font-medium text-slate-900">\r
          {labels.body}\r
        </label>\r
        <textarea\r
          id={\`\${id}-body\`}\r
          rows={3}\r
          value={body}\r
          maxLength={maxLength}\r
          placeholder={placeholder}\r
          aria-invalid={tooShort}\r
          aria-describedby={\`\${id}-hint\`}\r
          onChange={(event) => setBody(event.target.value)}\r
          className="resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm aria-invalid:border-rose-500"\r
        />\r
        <p\r
          id={\`\${id}-hint\`}\r
          className={\`flex justify-between text-xs \${tooShort ? "text-rose-600" : "text-slate-500"}\`}\r
        >\r
          <span>{labels.hint(minLength)}</span>\r
          <span className="tabular-nums">\r
            {body.trim().length}/{maxLength}\r
          </span>\r
        </p>\r
      </div>\r
      <button\r
        type="submit"\r
        className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {labels.submit}\r
      </button>\r
    </form>\r
  );\r
}\r
`;export{e as default};