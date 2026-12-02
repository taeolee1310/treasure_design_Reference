var e=`import { useRef, useState } from "react";\r
\r
import { SkipLink } from "@/shared/ui/patterns/skip-link/SkipLink";\r
\r
export function SkipLinkDemo() {\r
  const mainRef = useRef<HTMLHeadingElement>(null);\r
  const [skipped, setSkipped] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4">\r
      <div className="flex items-center justify-between gap-2">\r
        <SkipLink\r
          href="#demo-main-heading"\r
          alwaysVisible\r
          onSkip={() => {\r
            setSkipped(true);\r
            mainRef.current?.focus();\r
          }}\r
        />\r
        <span className="text-[11px] text-slate-400">Tab 첫 번째 요소</span>\r
      </div>\r
\r
      <nav\r
        aria-label="예시 상단 메뉴"\r
        className="flex gap-2 border-y border-slate-100 py-1.5 text-xs text-slate-500"\r
      >\r
        <span>홈</span>\r
        <span>소개</span>\r
        <span>문서</span>\r
        <span>문의</span>\r
      </nav>\r
\r
      <div className="rounded-lg bg-slate-50 p-2.5">\r
        <h3\r
          id="demo-main-heading"\r
          ref={mainRef}\r
          tabIndex={-1}\r
          className="rounded text-sm font-semibold text-slate-900 focus:bg-blue-50 focus:ring-2 focus:ring-blue-600 focus:outline-none"\r
        >\r
          본문 시작 영역\r
        </h3>\r
        <p role="status" className="mt-1 text-xs text-slate-600">\r
          {skipped\r
            ? "상단 메뉴를 건너뛰고 본문으로 이동했어요."\r
            : "본문으로 건너뛰기를 누르면 초점이 본문으로 바로 옮겨가요."}\r
        </p>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};