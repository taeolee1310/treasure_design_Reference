var e=`import { useId } from "react";\r
\r
export interface StarRatingProps {\r
  readonly label: string;\r
  readonly value: number;\r
  readonly onChange: (value: number) => void;\r
  /** 1 for whole stars, 0.5 for half stars. */\r
  readonly step?: 1 | 0.5;\r
  readonly max?: number;\r
  readonly format?: (value: number) => string;\r
}\r
\r
const STAR =\r
  "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5Z";\r
\r
/**\r
 * Stars backed by native radio buttons, so arrow keys move the rating and screen\r
 * readers hear "4.5점" for each choice. With step 0.5 each star has a left and a right\r
 * half to click.\r
 */\r
export function StarRating({\r
  label,\r
  value,\r
  onChange,\r
  step = 1,\r
  max = 5,\r
  format = (score) => \`\${score}점\`,\r
}: StarRatingProps) {\r
  const name = useId();\r
  const choices = Array.from({ length: max / step }, (_, index) => (index + 1) * step);\r
\r
  return (\r
    <fieldset className="flex items-center gap-3">\r
      <legend className="sr-only">{label}</legend>\r
      <div className="relative flex">\r
        {Array.from({ length: max }, (_, index) => {\r
          const fill = Math.max(0, Math.min(1, value - index));\r
          return (\r
            <svg key={index} viewBox="0 0 24 24" aria-hidden="true" className="size-8">\r
              <defs>\r
                <clipPath id={\`\${name}-\${index}\`}>\r
                  <rect width={24 * fill} height="24" />\r
                </clipPath>\r
              </defs>\r
              <path d={STAR} className="fill-slate-200" />\r
              <path d={STAR} clipPath={\`url(#\${name}-\${index})\`} className="fill-amber-400" />\r
            </svg>\r
          );\r
        })}\r
        <div className="absolute inset-0 flex">\r
          {choices.map((choice) => (\r
            <label\r
              key={choice}\r
              className="h-full cursor-pointer"\r
              style={{ width: \`\${(step / max) * 100}%\` }}\r
            >\r
              <input\r
                type="radio"\r
                name={name}\r
                value={choice}\r
                checked={value === choice}\r
                onChange={() => onChange(choice)}\r
                aria-label={format(choice)}\r
                className="peer sr-only"\r
              />\r
              <span className="block size-full rounded peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600" />\r
            </label>\r
          ))}\r
        </div>\r
      </div>\r
      <span aria-hidden="true" className="text-sm font-semibold text-slate-800 tabular-nums">\r
        {value > 0 ? format(value) : ""}\r
      </span>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};