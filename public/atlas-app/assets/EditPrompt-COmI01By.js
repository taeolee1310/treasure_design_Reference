var e=`import { useEffect, useId, useRef, useState } from "react";\r
\r
export interface EditPromptProps {\r
  readonly text: string;\r
  readonly onSubmit: (text: string) => void;\r
  readonly labels?: {\r
    readonly edit: string;\r
    readonly cancel: string;\r
    readonly send: string;\r
    readonly field: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = { edit: "수정", cancel: "취소", send: "보내기", field: "질문 수정" };\r
\r
/**\r
 * Sent question that can be edited in place. 수정 turns the bubble into a text box with\r
 * the old text; 보내기 asks again from that point, and 취소 or Escape restores the\r
 * original without changing anything.\r
 */\r
export function EditPrompt({ text, onSubmit, labels = DEFAULT_LABELS }: EditPromptProps) {\r
  const id = useId();\r
  const [editing, setEditing] = useState(false);\r
  const [draft, setDraft] = useState(text);\r
  const fieldRef = useRef<HTMLTextAreaElement>(null);\r
  const editRef = useRef<HTMLButtonElement>(null);\r
\r
  useEffect(() => {\r
    if (editing) {\r
      fieldRef.current?.focus();\r
      fieldRef.current?.select();\r
    }\r
  }, [editing]);\r
\r
  function cancel() {\r
    setDraft(text);\r
    setEditing(false);\r
    requestAnimationFrame(() => editRef.current?.focus());\r
  }\r
\r
  if (editing) {\r
    return (\r
      <form\r
        onSubmit={(event) => {\r
          event.preventDefault();\r
          if (!draft.trim()) return;\r
          onSubmit(draft.trim());\r
          setEditing(false);\r
        }}\r
        className="ml-auto grid w-full max-w-[85%] gap-2 rounded-2xl bg-slate-100 p-2"\r
      >\r
        <label htmlFor={id} className="sr-only">\r
          {labels.field}\r
        </label>\r
        <textarea\r
          id={id}\r
          ref={fieldRef}\r
          rows={2}\r
          value={draft}\r
          onChange={(event) => setDraft(event.target.value)}\r
          onKeyDown={(event) => event.key === "Escape" && cancel()}\r
          className="resize-none rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm"\r
        />\r
        <div className="flex justify-end gap-1">\r
          <button\r
            type="button"\r
            onClick={cancel}\r
            className="rounded-md px-2 py-1 text-xs text-slate-600 hover:bg-slate-200"\r
          >\r
            {labels.cancel}\r
          </button>\r
          <button\r
            type="submit"\r
            className="rounded-md bg-slate-900 px-2 py-1 text-xs font-semibold text-white"\r
          >\r
            {labels.send}\r
          </button>\r
        </div>\r
      </form>\r
    );\r
  }\r
\r
  return (\r
    <div className="group ml-auto flex max-w-[85%] items-center gap-1 self-end">\r
      <button\r
        ref={editRef}\r
        type="button"\r
        onClick={() => setEditing(true)}\r
        className="rounded-md px-2 py-1 text-xs text-slate-500 hover:bg-slate-100"\r
      >\r
        {labels.edit}\r
      </button>\r
      <p className="rounded-2xl rounded-br-sm bg-slate-900 px-3 py-2 text-sm text-white">{text}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};