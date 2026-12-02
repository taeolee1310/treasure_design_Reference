var e=`import { useEffect, useRef, useState } from "react";\r
\r
export interface InlineEditProps {\r
  readonly label: string;\r
  readonly value: string;\r
  readonly onSave: (nextValue: string) => void;\r
}\r
\r
/**\r
 * Click-to-edit text control that switches seamlessly from static text to an input in place.\r
 * Saves on Enter or blur, cancels on Escape, and restores focus to the trigger button. Keys\r
 * pressed while an IME is still composing a character are left to the IME.\r
 */\r
export function InlineEdit({ label, value, onSave }: InlineEditProps) {\r
  const [editing, setEditing] = useState(false);\r
  const [draft, setDraft] = useState(value);\r
  const inputRef = useRef<HTMLInputElement>(null);\r
  const buttonRef = useRef<HTMLButtonElement>(null);\r
\r
  useEffect(() => {\r
    if (editing) inputRef.current?.select();\r
  }, [editing]);\r
\r
  const commit = () => {\r
    const trimmed = draft.trim();\r
    if (trimmed) onSave(trimmed);\r
    else setDraft(value);\r
    setEditing(false);\r
    queueMicrotask(() => buttonRef.current?.focus());\r
  };\r
\r
  const cancel = () => {\r
    setDraft(value);\r
    setEditing(false);\r
    queueMicrotask(() => buttonRef.current?.focus());\r
  };\r
\r
  if (editing) {\r
    return (\r
      <input\r
        ref={inputRef}\r
        type="text"\r
        aria-label={label}\r
        value={draft}\r
        onChange={(event) => setDraft(event.target.value)}\r
        onBlur={commit}\r
        onKeyDown={(event) => {\r
          // Enter and Escape during IME composition (e.g. Korean) only finish the syllable.\r
          if (event.nativeEvent.isComposing) return;\r
          if (event.key === "Enter") {\r
            event.preventDefault();\r
            commit();\r
          } else if (event.key === "Escape") {\r
            event.preventDefault();\r
            cancel();\r
          }\r
        }}\r
        className="w-full rounded-md border border-blue-500 bg-white px-2 py-1 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-blue-200 focus:outline-none"\r
      />\r
    );\r
  }\r
\r
  return (\r
    <button\r
      ref={buttonRef}\r
      type="button"\r
      aria-label={\`\${label}: \${value} (클릭해 수정)\`}\r
      onClick={() => {\r
        setDraft(value);\r
        setEditing(true);\r
      }}\r
      className="group flex w-full items-center justify-between rounded-md px-2 py-1 text-left text-sm font-semibold text-slate-900 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
    >\r
      <span className="truncate">{value}</span>\r
      <span className="ml-2 text-xs font-normal text-slate-400 group-hover:text-slate-600">\r
        수정\r
      </span>\r
    </button>\r
  );\r
}\r
`;export{e as default};