var e=`import { useState } from "react";\r
\r
import { FPattern, type FPatternItem } from "@/shared/ui/patterns/f-pattern/FPattern";\r
\r
const GUIDE_ITEMS: readonly FPatternItem[] = [\r
  {\r
    id: "color",\r
    heading: "색상 토큰",\r
    summary: "역할 이름으로 라이트·다크 테마 대응",\r
    meta: "1장",\r
  },\r
  { id: "space", heading: "여백 규칙", summary: "4px 배수 간격으로 카드와 문단 정렬", meta: "2장" },\r
  { id: "a11y", heading: "접근성 기준", summary: "명도 대비와 키보드 초점 순서 점검", meta: "3장" },\r
];\r
\r
export function FPatternDemo() {\r
  const [showPath, setShowPath] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-2">\r
      <div className="relative h-56 rounded-xl border border-slate-200 bg-white">\r
        <FPattern\r
          headline={<h3 className="text-base font-bold text-slate-900">디자인 시스템 가이드</h3>}\r
          lead={\r
            <p className="text-xs text-slate-600">\r
              핵심 키워드를 왼쪽 앞에 두면 긴 글도 빠르게 훑어요.\r
            </p>\r
          }\r
          items={GUIDE_ITEMS}\r
        />\r
        {showPath ? (\r
          <svg\r
            aria-hidden="true"\r
            viewBox="0 0 100 100"\r
            preserveAspectRatio="none"\r
            className="pointer-events-none absolute inset-0 size-full"\r
          >\r
            <path\r
              d="M10 13 L88 13 M10 31 L70 31 M10 13 L10 88"\r
              fill="none"\r
              stroke="#f43f5e"\r
              strokeWidth="1.25"\r
              strokeDasharray="3 2"\r
              vectorEffect="non-scaling-stroke"\r
            />\r
          </svg>\r
        ) : null}\r
      </div>\r
      <label className="flex items-center justify-end gap-2 text-xs text-slate-600">\r
        <input\r
          type="checkbox"\r
          checked={showPath}\r
          onChange={(event) => setShowPath(event.target.checked)}\r
        />\r
        시선 흐름 보기\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};