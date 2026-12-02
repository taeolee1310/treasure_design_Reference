var e=`import { useState } from "react";\r
import { PullToRefresh } from "@/shared/ui/patterns/pull-to-refresh/PullToRefresh";\r
\r
const INITIAL_NEWS = ["배송 일정 안내", "서비스 점검 안내", "이번 주 새 기능"];\r
const REFRESH_COPY = {\r
  button: "새로고침",\r
  pull: "아래로 당기기",\r
  release: "놓아서 새로고침",\r
  loading: "새 소식을 불러오는 중",\r
  success: "새로고침을 완료했어요",\r
  error: "새로고침에 실패했어요. 다시 시도해 주세요.",\r
};\r
\r
export function PullToRefreshDemo() {\r
  const [items, setItems] = useState<readonly string[]>(INITIAL_NEWS);\r
  const [fail, setFail] = useState(false);\r
\r
  async function refresh(signal: AbortSignal) {\r
    await new Promise<void>((resolve) => window.setTimeout(resolve, 800));\r
    if (signal.aborted) return;\r
    if (fail) throw new Error("Request failed");\r
    setItems((current) =>\r
      current.includes("새 공지가 올라왔어요") ? current : ["새 공지가 올라왔어요", ...current],\r
    );\r
  }\r
\r
  return (\r
    <section className="w-full max-w-sm">\r
      <h2 className="mb-2 text-sm font-semibold text-slate-900">소식</h2>\r
      <PullToRefresh onRefresh={refresh} labels={REFRESH_COPY}>\r
        <ul className="divide-y divide-slate-100 bg-white px-3 text-sm">\r
          {items.map((item) => (\r
            <li key={item} className="py-2">\r
              {item}\r
            </li>\r
          ))}\r
        </ul>\r
      </PullToRefresh>\r
      <label className="mt-2 flex items-center gap-2 text-xs text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={fail}\r
          onChange={(event) => setFail(event.currentTarget.checked)}\r
        />\r
        요청 실패 재현\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};