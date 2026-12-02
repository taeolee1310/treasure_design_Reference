var e=`import { useEffect, useId, useRef } from "react";\r
\r
export interface UnsavedChangesDialogProps {\r
  readonly open: boolean;\r
  readonly onSave: () => void;\r
  readonly onDiscard: () => void;\r
  readonly onCancel: () => void;\r
  readonly labels?: {\r
    readonly title: string;\r
    readonly body: string;\r
    readonly save: string;\r
    readonly discard: string;\r
    readonly cancel: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  title: "저장하지 않은 내용이 있어요",\r
  body: "나가면 바꾼 내용이 사라져요",\r
  save: "저장하고 나가기",\r
  discard: "저장하지 않고 나가기",\r
  cancel: "계속 편집",\r
};\r
\r
/**\r
 * Asked only when leaving with unsaved edits. Three plain choices name their result:\r
 * save and leave, leave without saving, or keep editing (the safe default, focused first).\r
 */\r
export function UnsavedChangesDialog({\r
  open,\r
  onSave,\r
  onDiscard,\r
  onCancel,\r
  labels = DEFAULT_LABELS,\r
}: UnsavedChangesDialogProps) {\r
  const id = useId();\r
  const cancelRef = useRef<HTMLButtonElement>(null);\r
\r
  useEffect(() => {\r
    if (open) cancelRef.current?.focus();\r
  }, [open]);\r
\r
  if (!open) return null;\r
  return (\r
    <div\r
      role="alertdialog"\r
      aria-modal="true"\r
      aria-labelledby={\`\${id}-title\`}\r
      aria-describedby={\`\${id}-body\`}\r
      onKeyDown={(event) => {\r
        if (event.key === "Escape") onCancel();\r
      }}\r
      className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-lg"\r
    >\r
      <h3 id={\`\${id}-title\`} className="font-semibold text-slate-900">\r
        {labels.title}\r
      </h3>\r
      <p id={\`\${id}-body\`} className="text-slate-600">\r
        {labels.body}\r
      </p>\r
      <div className="grid gap-2">\r
        <button\r
          type="button"\r
          onClick={onSave}\r
          className="rounded-lg bg-slate-900 px-3 py-2 font-medium text-white"\r
        >\r
          {labels.save}\r
        </button>\r
        <button\r
          type="button"\r
          onClick={onDiscard}\r
          className="rounded-lg border border-slate-300 px-3 py-2 font-medium text-rose-600"\r
        >\r
          {labels.discard}\r
        </button>\r
        <button\r
          ref={cancelRef}\r
          type="button"\r
          onClick={onCancel}\r
          className="rounded-lg px-3 py-2 font-medium text-slate-700"\r
        >\r
          {labels.cancel}\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};