var e=`export interface HighlightTextProps {\r
  readonly text: string;\r
  /** Search text; each space-separated word is marked wherever it appears. */\r
  readonly query: string;\r
}\r
\r
function escape(word: string) {\r
  return word.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&");\r
}\r
\r
/**\r
 * Text with the parts that match the search marked (<mark>), case-insensitive and for\r
 * every word of the query. The text itself is not changed, so it reads the same.\r
 */\r
export function HighlightText({ text, query }: HighlightTextProps) {\r
  const words = query.trim().split(/\\s+/).filter(Boolean).map(escape);\r
  if (words.length === 0) return <>{text}</>;\r
  const pattern = new RegExp(\`(\${words.join("|")})\`, "gi");\r
  return (\r
    <>\r
      {text.split(pattern).map((part, index) =>\r
        index % 2 === 1 ? (\r
          <mark key={index} className="rounded-sm bg-amber-100 font-semibold text-inherit">\r
            {part}\r
          </mark>\r
        ) : (\r
          part\r
        ),\r
      )}\r
    </>\r
  );\r
}\r
`;export{e as default};