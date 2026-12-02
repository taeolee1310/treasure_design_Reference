var e=`import type { ReactNode } from "react";\r
\r
export interface RegenerateResponseProps {\r
  /** All answers to the same question, oldest first. */\r
  readonly versions: readonly ReactNode[];\r
  readonly current: number;\r
  readonly onCurrentChange: (index: number) => void;\r
  readonly onRegenerate: () => void;\r
  readonly generating: boolean;\r
  readonly labels?: {\r
    readonly previous: string;\r
    readonly next: string;\r
    readonly regenerate: string;\r
    readonly generating: string;\r
    readonly position: (index: number, total: number) => string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  previous: "이전 답변",\r
  next: "다음 답변",\r
  regenerate: "다시 생성",\r
  generating: "새 답변을 만드는 중",\r
  position: (index: number, total: number) => \`\${index} / \${total}\`,\r
};\r
\r
/**\r
 * Answer with its earlier versions kept: 다시 생성 adds a new answer to the same\r
 * question, and ‹ 2 / 2 › moves between them so a good earlier answer is never lost.\r
 */\r
export function RegenerateResponse({\r
  versions,\r
  current,\r
  onCurrentChange,\r
  onRegenerate,\r
  generating,\r
  labels = DEFAULT_LABELS,\r
}: RegenerateResponseProps) {\r
  const total = versions.length;\r
  return (\r
    <div className="grid gap-2">\r
      <div\r
        aria-live="polite"\r
        className="rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm text-slate-900 shadow-sm"\r
      >\r
        {generating ? (\r
          <span className="text-slate-500">{labels.generating}</span>\r
        ) : (\r
          versions[current]\r
        )}\r
      </div>\r
      <div className="flex items-center gap-1 text-xs text-slate-600">\r
        <button\r
          type="button"\r
          aria-label={labels.previous}\r
          disabled={current === 0 || generating}\r
          onClick={() => onCurrentChange(current - 1)}\r
          className="grid size-7 place-items-center rounded-md hover:bg-slate-100 disabled:opacity-30"\r
        >\r
          <span aria-hidden="true">‹</span>\r
        </button>\r
        <span className="tabular-nums">{labels.position(current + 1, total)}</span>\r
        <button\r
          type="button"\r
          aria-label={labels.next}\r
          disabled={current === total - 1 || generating}\r
          onClick={() => onCurrentChange(current + 1)}\r
          className="grid size-7 place-items-center rounded-md hover:bg-slate-100 disabled:opacity-30"\r
        >\r
          <span aria-hidden="true">›</span>\r
        </button>\r
        <button\r
          type="button"\r
          disabled={generating}\r
          onClick={onRegenerate}\r
          className="ml-2 rounded-md border border-slate-200 px-2 py-1 hover:bg-slate-50 disabled:opacity-50"\r
        >\r
          {labels.regenerate}\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};