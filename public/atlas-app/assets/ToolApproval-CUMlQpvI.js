var e=`export type ToolApprovalStatus = "pending" | "approved" | "rejected";\r
\r
export interface ToolApprovalCardProps {\r
  /** Action name requested by the agent, e.g. "메일 보내기". */\r
  readonly actionName: string;\r
  /** Target or scope affected by the action, e.g. "팀 전체 (12명)". */\r
  readonly target: string;\r
  /** Plain-language summary of what will happen on approval. */\r
  readonly summary: string;\r
  readonly status: ToolApprovalStatus;\r
  readonly onApprove: () => void;\r
  readonly onReject: () => void;\r
  readonly onReset?: () => void;\r
}\r
\r
/**\r
 * Human-in-the-loop approval card shown before an AI agent executes a side-effecting tool\r
 * call (sending mail, editing files, making a payment). Clearly states what will happen and\r
 * requires an explicit approve or reject decision.\r
 */\r
export function ToolApprovalCard({\r
  actionName,\r
  target,\r
  summary,\r
  status,\r
  onApprove,\r
  onReject,\r
  onReset,\r
}: ToolApprovalCardProps) {\r
  return (\r
    <section\r
      aria-label={\`도구 실행 승인: \${actionName}\`}\r
      className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white"\r
    >\r
      <div className="flex items-center justify-between border-b border-slate-100 bg-amber-50/70 px-4 py-2.5">\r
        <span className="text-xs font-semibold text-amber-900">실행 승인 요청</span>\r
        <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">\r
          {status === "pending" ? "승인 대기" : status === "approved" ? "실행 완료" : "거절됨"}\r
        </span>\r
      </div>\r
\r
      <div className="space-y-2 p-4">\r
        <h3 className="text-sm font-semibold text-slate-900">{actionName}</h3>\r
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">\r
          <dt className="text-slate-500">대상</dt>\r
          <dd className="font-medium text-slate-800">{target}</dd>\r
          <dt className="text-slate-500">내용</dt>\r
          <dd className="text-slate-700">{summary}</dd>\r
        </dl>\r
      </div>\r
\r
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-2.5">\r
        {status === "pending" ? (\r
          <>\r
            <button\r
              type="button"\r
              onClick={onReject}\r
              className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              거절\r
            </button>\r
            <button\r
              type="button"\r
              onClick={onApprove}\r
              className="flex-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              승인\r
            </button>\r
          </>\r
        ) : (\r
          <>\r
            <p\r
              role="status"\r
              className={\`text-xs font-medium \${status === "approved" ? "text-emerald-700" : "text-slate-600"}\`}\r
            >\r
              {status === "approved" ? "승인해 실행을 마쳤어요" : "실행을 거절했어요"}\r
            </p>\r
            {onReset ? (\r
              <button\r
                type="button"\r
                onClick={onReset}\r
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              >\r
                다시 요청\r
              </button>\r
            ) : null}\r
          </>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};