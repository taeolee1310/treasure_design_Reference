var e=`import { HistoryBackButton, useHistoryStack } from "@/shared/ui/patterns/history-back/HistoryBack";\r
\r
type ScreenId = "search" | "earbuds" | "case";\r
\r
const SCREEN_LABELS: Readonly<Record<ScreenId, string>> = {\r
  search: "검색",\r
  earbuds: "무선 이어폰",\r
  case: "휴대용 케이스",\r
};\r
\r
const INITIAL_STACK: readonly [ScreenId, ...ScreenId[]] = ["search", "earbuds", "case"];\r
\r
export function HistoryBackDemo() {\r
  const { stack, current, previous, canGoBack, push, back } = useHistoryStack(INITIAL_STACK);\r
\r
  return (\r
    <div className="flex h-64 w-full max-w-xs flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-100 px-3 py-2">\r
        <HistoryBackButton\r
          previousLabel={previous ? SCREEN_LABELS[previous] : undefined}\r
          disabled={!canGoBack}\r
          onBack={back}\r
        />\r
        <span className="text-xs text-slate-500">기록 {stack.length}단계</span>\r
      </header>\r
\r
      <div className="flex-1 space-y-2.5 p-4">\r
        <h3 className="text-base font-semibold text-slate-900">{SCREEN_LABELS[current]}</h3>\r
\r
        {current === "case" ? (\r
          <p className="text-sm text-slate-600">\r
            방금 거쳐 온 방문 기록 순서대로 직전 화면으로 되돌아가요.\r
          </p>\r
        ) : current === "earbuds" ? (\r
          <div className="space-y-2">\r
            <p className="text-xs text-slate-500">함께 본 상품</p>\r
            <button\r
              type="button"\r
              onClick={() => push("case")}\r
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              <span>휴대용 케이스</span>\r
              <span aria-hidden="true" className="text-slate-400">\r
                ›\r
              </span>\r
            </button>\r
          </div>\r
        ) : (\r
          <div className="space-y-1.5">\r
            {(["earbuds", "case"] as const).map((target) => (\r
              <button\r
                key={target}\r
                type="button"\r
                onClick={() => push(target)}\r
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              >\r
                <span>{SCREEN_LABELS[target]}</span>\r
                <span aria-hidden="true" className="text-slate-400">\r
                  ›\r
                </span>\r
              </button>\r
            ))}\r
            <p className="text-xs text-slate-500">이전 기록의 시작 화면이에요.</p>\r
          </div>\r
        )}\r
      </div>\r
\r
      <p\r
        aria-label="방문 기록"\r
        className="truncate border-t border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-500"\r
      >\r
        방문 기록: {stack.map((id) => SCREEN_LABELS[id]).join(" → ")}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};