var e=`import { useState } from "react";\r
\r
import { Breadcrumb, type BreadcrumbItem } from "@/shared/ui/patterns/breadcrumb/Breadcrumb";\r
\r
const FULL_TRAIL: readonly BreadcrumbItem[] = [\r
  { label: "홈", href: "/" },\r
  { label: "가전", href: "/electronics" },\r
  { label: "주방가전", href: "/electronics/kitchen" },\r
  { label: "에어프라이어", href: "/electronics/kitchen/air-fryer" },\r
];\r
\r
export function BreadcrumbDemo() {\r
  const [depth, setDepth] = useState(FULL_TRAIL.length);\r
  const trail = FULL_TRAIL.slice(0, depth);\r
  const current = trail.at(-1);\r
\r
  return (\r
    <div className="w-full max-w-md space-y-4">\r
      <Breadcrumb\r
        items={trail}\r
        label="현재 위치"\r
        onNavigate={(item, event) => {\r
          // A client-side router would navigate here instead of reloading the page.\r
          event.preventDefault();\r
          setDepth(FULL_TRAIL.indexOf(item) + 1);\r
        }}\r
      />\r
      <div className="rounded-xl border border-slate-200 bg-white p-4">\r
        <p className="text-base font-semibold text-slate-900">{current?.label}</p>\r
        <p className="mt-1 text-xs text-slate-500">상위 경로를 눌러 이동해 보세요.</p>\r
        {depth < FULL_TRAIL.length ? (\r
          <button\r
            type="button"\r
            onClick={() => setDepth(FULL_TRAIL.length)}\r
            className="mt-3 text-xs font-medium text-slate-900 underline underline-offset-2"\r
          >\r
            상품 페이지로 돌아가기\r
          </button>\r
        ) : null}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};