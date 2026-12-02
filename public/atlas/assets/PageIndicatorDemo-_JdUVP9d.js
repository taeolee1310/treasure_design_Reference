var e=`import { useState } from "react";\r
\r
import { PageIndicator } from "@/shared/ui/patterns/page-indicator/PageIndicator";\r
\r
const PAGES = [\r
  "할 일을 한곳에 모아요",\r
  "마감일을 알려 드려요",\r
  "팀과 함께 나눠요",\r
  "이제 시작해 볼까요",\r
] as const;\r
\r
export function PageIndicatorDemo() {\r
  const [page, setPage] = useState(0);\r
\r
  return (\r
    <div className="flex w-60 flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">\r
      <p className="grid h-20 place-items-center text-center text-base font-semibold text-slate-900">\r
        {PAGES[page]}\r
      </p>\r
      <PageIndicator\r
        count={PAGES.length}\r
        current={page}\r
        onSelect={setPage}\r
        pageLabel={(index, total) => \`\${index + 1} / \${total}\`}\r
      />\r
      <button\r
        type="button"\r
        onClick={() => setPage((value) => (value + 1) % PAGES.length)}\r
        className="w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {page === PAGES.length - 1 ? "처음으로" : "다음"}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};