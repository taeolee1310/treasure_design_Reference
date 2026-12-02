var e=`import { useState } from "react";\r
\r
import { OptimisticLikeButton } from "@/shared/ui/patterns/optimistic-ui/OptimisticLikeButton";\r
\r
const SERVER_DELAY_MS = 1000;\r
\r
export function OptimisticUiDemo() {\r
  const [saved, setSaved] = useState({ liked: false, count: 12 });\r
  const [failNext, setFailNext] = useState(false);\r
\r
  async function save(liked: boolean) {\r
    await new Promise((resolve) => window.setTimeout(resolve, SERVER_DELAY_MS));\r
    if (failNext) {\r
      setFailNext(false);\r
      throw new Error("network");\r
    }\r
    setSaved((current) => ({ liked, count: current.count + (liked ? 1 : -1) }));\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">\r
        <div\r
          aria-hidden="true"\r
          className="h-24 bg-gradient-to-br from-amber-200 via-rose-300 to-indigo-400"\r
        />\r
        <div className="space-y-3 p-4">\r
          <p className="text-sm font-semibold text-slate-900">한강 노을</p>\r
          <OptimisticLikeButton\r
            label="좋아요"\r
            errorText="좋아요를 반영하지 못했어요"\r
            liked={saved.liked}\r
            count={saved.count}\r
            onChange={save}\r
          />\r
          <p className="text-xs text-slate-500">서버에 저장된 값: {saved.count}</p>\r
        </div>\r
      </article>\r
      <label className="flex items-center gap-2 text-xs text-slate-600">\r
        <input\r
          type="checkbox"\r
          checked={failNext}\r
          onChange={(event) => setFailNext(event.target.checked)}\r
        />\r
        다음 요청 실패시키기\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};