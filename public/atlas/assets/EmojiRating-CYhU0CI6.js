var e=`import { useId } from "react";\r
\r
export interface EmojiRatingProps {\r
  readonly question: string;\r
  readonly value: number | null;\r
  readonly onChange: (value: number) => void;\r
  /** Five labels from worst to best. */\r
  readonly labels: readonly [string, string, string, string, string];\r
}\r
\r
const MOUTHS = [\r
  "M8 17c1.5-2 6.5-2 8 0",\r
  "M8 16.5c1.5-1 6.5-1 8 0",\r
  "M8 16h8",\r
  "M8 15.5c1.5 1 6.5 1 8 0",\r
  "M7.5 14.5c1.5 3 7.5 3 9 0",\r
];\r
\r
/**\r
 * Satisfaction scale drawn as five faces in order, from frowning to smiling. They are\r
 * radio buttons with text labels, so the order and meaning do not rely on reading the\r
 * faces, and the chosen label is shown below.\r
 */\r
export function EmojiRating({ question, value, onChange, labels }: EmojiRatingProps) {\r
  const name = useId();\r
  return (\r
    <fieldset>\r
      <legend className="text-sm font-semibold text-slate-900">{question}</legend>\r
      <div className="mt-3 flex justify-between gap-1">\r
        {MOUTHS.map((mouth, index) => {\r
          const score = index + 1;\r
          return (\r
            <label key={mouth} className="group grid cursor-pointer justify-items-center gap-1">\r
              <input\r
                type="radio"\r
                name={name}\r
                value={score}\r
                checked={value === score}\r
                onChange={() => onChange(score)}\r
                aria-label={labels[index]}\r
                className="peer sr-only"\r
              />\r
              <svg\r
                viewBox="0 0 24 24"\r
                aria-hidden="true"\r
                className="size-10 rounded-full text-slate-400 transition peer-checked:scale-110 peer-checked:text-amber-500 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 motion-reduce:transition-none"\r
              >\r
                <circle cx="12" cy="12" r="10" className="fill-current opacity-20" />\r
                <circle\r
                  cx="12"\r
                  cy="12"\r
                  r="10"\r
                  fill="none"\r
                  stroke="currentColor"\r
                  strokeWidth="1.5"\r
                />\r
                <circle cx="9" cy="10" r="1.2" fill="currentColor" />\r
                <circle cx="15" cy="10" r="1.2" fill="currentColor" />\r
                <path\r
                  d={mouth}\r
                  fill="none"\r
                  stroke="currentColor"\r
                  strokeWidth="1.5"\r
                  strokeLinecap="round"\r
                />\r
              </svg>\r
            </label>\r
          );\r
        })}\r
      </div>\r
      <p aria-hidden="true" className="mt-2 h-5 text-center text-sm font-semibold text-slate-800">\r
        {value ? labels[value - 1] : ""}\r
      </p>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};