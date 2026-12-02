var e=`import { useState } from "react";\r
\r
import { NotFoundPage } from "@/shared/ui/patterns/not-found-page/NotFoundPage";\r
\r
const BROKEN_PATH = "/blog/ui-patern";\r
\r
export function NotFoundPageDemo() {\r
  const [path, setPath] = useState(BROKEN_PATH);\r
  const [message, setMessage] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <p className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-500">\r
        {path}\r
      </p>\r
      {path === "/" ? (\r
        <div className="px-6 py-10 text-center">\r
          <p className="text-sm font-semibold text-slate-900">홈</p>\r
          <button\r
            type="button"\r
            onClick={() => setPath(BROKEN_PATH)}\r
            className="mt-3 text-xs font-medium text-blue-700 underline underline-offset-2"\r
          >\r
            없는 주소 열기\r
          </button>\r
        </div>\r
      ) : (\r
        <>\r
          <NotFoundPage\r
            title="페이지를 찾을 수 없어요"\r
            description="주소가 바뀌었거나 삭제된 페이지예요."\r
            searchPlaceholder="찾으려던 내용"\r
            searchLabel="검색"\r
            onSearch={(query) => setMessage(\`‘\${query}’ 검색 결과로 이동해요\`)}\r
            homeAction={\r
              <button\r
                type="button"\r
                onClick={() => {\r
                  setMessage("");\r
                  setPath("/");\r
                }}\r
                className="font-medium text-blue-700 underline underline-offset-2"\r
              >\r
                홈으로 가기\r
              </button>\r
            }\r
          />\r
          <p role="status" className="-mt-4 min-h-4 pb-3 text-center text-xs text-slate-500">\r
            {message}\r
          </p>\r
        </>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};