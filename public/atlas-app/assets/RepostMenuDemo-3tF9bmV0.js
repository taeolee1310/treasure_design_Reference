var e=`import { useState } from "react";\r
import { RepostMenu } from "@/shared/ui/patterns/repost/RepostMenu";\r
\r
const LABELS = { button: "리포스트", repost: "리포스트", undo: "리포스트 취소", quote: "인용하기" };\r
\r
export function RepostMenuDemo() {\r
  const [reposted, setReposted] = useState(false);\r
  const [quoting, setQuoting] = useState(false);\r
  const [message, setMessage] = useState("");\r
\r
  return (\r
    <article className="grid w-80 gap-2 rounded-3xl border border-slate-200 bg-white p-5 pt-24">\r
      <p className="text-xs text-slate-500">서연</p>\r
      <p className="text-sm text-slate-900">이번 주말 서울숲에서 플리마켓 열려요</p>\r
      <div className="-ml-3 flex items-center">\r
        <RepostMenu\r
          reposted={reposted}\r
          count={12 + (reposted ? 1 : 0)}\r
          labels={LABELS}\r
          onRepost={(next) => {\r
            setReposted(next);\r
            setMessage(next ? "내 피드에 리포스트했어요" : "리포스트를 취소했어요");\r
          }}\r
          onQuote={() => setQuoting(true)}\r
        />\r
      </div>\r
      {quoting ? (\r
        <textarea\r
          autoFocus\r
          aria-label="인용하기"\r
          rows={2}\r
          placeholder="내 생각 덧붙이기"\r
          className="resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm"\r
        />\r
      ) : null}\r
      <p role="status" className="h-4 text-xs text-emerald-700">\r
        {message}\r
      </p>\r
    </article>\r
  );\r
}\r
`;export{e as default};