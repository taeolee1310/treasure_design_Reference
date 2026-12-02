var e=`export interface InlineAiAction {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
export interface InlineAiCommandProps {\r
  readonly open: boolean;\r
  readonly actions: readonly InlineAiAction[];\r
  readonly preview?: string;\r
  readonly onOpen: () => void;\r
  readonly onSelect: (id: string) => void;\r
  readonly onApply: () => void;\r
  readonly onCancel: () => void;\r
}\r
\r
/**\r
 * Lightweight command trigger and anchored popover inside a writing surface so users can\r
 * ask AI to rewrite or summarize selected text without switching to a separate chat window.\r
 */\r
export function InlineAiCommand({\r
  open,\r
  actions,\r
  preview,\r
  onOpen,\r
  onSelect,\r
  onApply,\r
  onCancel,\r
}: InlineAiCommandProps) {\r
  return (\r
    <div className="space-y-2">\r
      <div className="flex items-center justify-between gap-2">\r
        <button\r
          type="button"\r
          aria-expanded={open}\r
          onClick={open ? onCancel : onOpen}\r
          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          <span aria-hidden="true">/</span>\r
          <span>AI 요청</span>\r
        </button>\r
      </div>\r
\r
      {open ? (\r
        <div\r
          role="region"\r
          aria-label="인라인 AI 명령"\r
          className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5"\r
        >\r
          {preview ? (\r
            <>\r
              <p className="rounded-lg bg-white p-2 text-xs text-slate-800 ring-1 ring-slate-200">\r
                {preview}\r
              </p>\r
              <div className="flex justify-end gap-1.5">\r
                <button\r
                  type="button"\r
                  onClick={onCancel}\r
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
                >\r
                  취소\r
                </button>\r
                <button\r
                  type="button"\r
                  onClick={onApply}\r
                  className="rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
                >\r
                  적용\r
                </button>\r
              </div>\r
            </>\r
          ) : (\r
            <ul role="menu" aria-label="AI 작업 선택" className="grid gap-1">\r
              {actions.map((action) => (\r
                <li key={action.id} role="none">\r
                  <button\r
                    type="button"\r
                    role="menuitem"\r
                    onClick={() => onSelect(action.id)}\r
                    className="w-full rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-slate-800 hover:bg-white focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
                  >\r
                    {action.label}\r
                  </button>\r
                </li>\r
              ))}\r
            </ul>\r
          )}\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};