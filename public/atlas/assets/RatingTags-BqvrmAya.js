var e=`export interface RatingTagsProps {\r
  readonly label: string;\r
  /** Tags that fit the chosen score (praise for high, problems for low). */\r
  readonly tags: readonly string[];\r
  readonly selected: readonly string[];\r
  readonly onChange: (selected: readonly string[]) => void;\r
}\r
\r
/**\r
 * Reason chips shown after a star rating, so people can say why in one tap. The chips\r
 * are toggle buttons (aria-pressed); swap the set when the score crosses from good to\r
 * bad, and keep writing optional.\r
 */\r
export function RatingTags({ label, tags, selected, onChange }: RatingTagsProps) {\r
  return (\r
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">\r
      {tags.map((tag) => {\r
        const on = selected.includes(tag);\r
        return (\r
          <button\r
            key={tag}\r
            type="button"\r
            aria-pressed={on}\r
            onClick={() =>\r
              onChange(on ? selected.filter((item) => item !== tag) : [...selected, tag])\r
            }\r
            className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50 aria-pressed:border-blue-600 aria-pressed:bg-blue-50 aria-pressed:text-blue-800"\r
          >\r
            {on ? <span aria-hidden="true">✓ </span> : null}\r
            {tag}\r
          </button>\r
        );\r
      })}\r
    </div>\r
  );\r
}\r
`;export{e as default};