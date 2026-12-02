var e=`import { useRef } from "react";\r
\r
import { BackToTop } from "@/shared/ui/patterns/back-to-top/BackToTop";\r
\r
export function BackToTopDemo() {\r
  const scrollRef = useRef<HTMLDivElement>(null);\r
  const headingRef = useRef<HTMLHeadingElement>(null);\r
\r
  return (\r
    <div className="relative h-72 w-full max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <div ref={scrollRef} className="h-full overflow-y-auto">\r
        <h3\r
          ref={headingRef}\r
          tabIndex={-1}\r
          className="px-4 pt-4 text-sm font-semibold text-slate-900 focus:outline-none"\r
        >\r
          공지사항\r
        </h3>\r
        <ul className="divide-y divide-slate-100 pb-16 text-sm">\r
          {Array.from({ length: 30 }, (_, index) => (\r
            <li key={index} className="px-4 py-3 text-slate-700">\r
              공지 {index + 1}\r
            </li>\r
          ))}\r
        </ul>\r
      </div>\r
      <BackToTop\r
        scrollRef={scrollRef}\r
        focusRef={headingRef}\r
        threshold={200}\r
        label="맨 위로"\r
        className="absolute right-4 bottom-4"\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};