var e=`import { useState } from "react";\r
\r
import { Pagination } from "@/shared/ui/patterns/pagination/Pagination";\r
\r
const TOTAL_PAGES = 20;\r
const PAGE_SIZE = 3;\r
\r
export function PaginationDemo() {\r
  const [page, setPage] = useState(1);\r
  const firstItem = (page - 1) * PAGE_SIZE + 1;\r
\r
  return (\r
    <div className="flex w-full max-w-md flex-col items-center gap-4">\r
      <ul className="w-full divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">\r
        {Array.from({ length: PAGE_SIZE }, (_, index) => (\r
          <li key={firstItem + index} className="px-4 py-2.5 text-sm text-slate-700">\r
            주문 #{String(firstItem + index).padStart(4, "0")}\r
          </li>\r
        ))}\r
      </ul>\r
      <Pagination\r
        page={page}\r
        totalPages={TOTAL_PAGES}\r
        onPageChange={setPage}\r
        label="주문 목록 페이지"\r
        previousLabel="이전 페이지"\r
        nextLabel="다음 페이지"\r
        pageLabel={(value) => \`\${value}페이지\`}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};