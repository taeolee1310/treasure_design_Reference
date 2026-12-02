var e=`import { useId, useRef, useState, type KeyboardEvent } from "react";\r
\r
export interface TagInputProps {\r
  readonly label: string;\r
  readonly tags: readonly string[];\r
  readonly onChange: (tags: readonly string[]) => void;\r
  readonly placeholder?: string;\r
  readonly maxTags?: number;\r
  /** Name for each remove button, e.g. (tag) => \`\${tag} 삭제\`. */\r
  readonly removeLabel?: (tag: string) => string;\r
  /** Live announcement after a change. */\r
  readonly announce?: (tag: string, action: "added" | "removed") => string;\r
}\r
\r
/**\r
 * Field that turns typed words into chips. Enter or a comma adds a tag, Backspace in\r
 * an empty field removes the last one, and every chip has its own remove button.\r
 * Enter is ignored while an IME (Korean, Japanese) is still composing a word.\r
 */\r
export function TagInput({\r
  label,\r
  tags,\r
  onChange,\r
  placeholder,\r
  maxTags = 10,\r
  removeLabel = (tag) => \`\${tag} 삭제\`,\r
  announce = (tag, action) => \`\${tag} 태그를 \${action === "added" ? "추가했어요" : "삭제했어요"}\`,\r
}: TagInputProps) {\r
  const id = useId();\r
  const inputRef = useRef<HTMLInputElement>(null);\r
  const [draft, setDraft] = useState("");\r
  const [message, setMessage] = useState("");\r
\r
  function add(raw: string) {\r
    const tag = raw.trim().replace(/,$/, "");\r
    if (!tag || tags.includes(tag) || tags.length >= maxTags) return;\r
    onChange([...tags, tag]);\r
    setMessage(announce(tag, "added"));\r
    setDraft("");\r
  }\r
\r
  function remove(tag: string) {\r
    onChange(tags.filter((item) => item !== tag));\r
    setMessage(announce(tag, "removed"));\r
    inputRef.current?.focus();\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {\r
    if (event.nativeEvent.isComposing) return;\r
    if (event.key === "Enter" || event.key === ",") {\r
      event.preventDefault();\r
      add(draft);\r
    } else if (event.key === "Backspace" && draft === "" && tags.length > 0) {\r
      remove(tags[tags.length - 1]!);\r
    }\r
  }\r
\r
  return (\r
    <div>\r
      <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2 py-1.5 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20">\r
        {tags.map((tag) => (\r
          <span\r
            key={tag}\r
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 py-0.5 pr-1 pl-2.5 text-sm text-slate-800"\r
          >\r
            {tag}\r
            <button\r
              type="button"\r
              aria-label={removeLabel(tag)}\r
              onClick={() => remove(tag)}\r
              className="grid size-5 place-items-center rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800"\r
            >\r
              <span aria-hidden="true">×</span>\r
            </button>\r
          </span>\r
        ))}\r
        <input\r
          ref={inputRef}\r
          id={id}\r
          value={draft}\r
          placeholder={tags.length === 0 ? placeholder : undefined}\r
          onChange={(event) => {\r
            const next = event.target.value;\r
            if (next.endsWith(",")) add(next);\r
            else setDraft(next);\r
          }}\r
          onKeyDown={handleKeyDown}\r
          onBlur={() => add(draft)}\r
          className="min-w-24 flex-1 py-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"\r
        />\r
      </div>\r
      <p role="status" className="sr-only">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};