var e=`import { useState } from "react";\r
\r
import { Navbar } from "@/shared/ui/patterns/navbar/Navbar";\r
\r
const ITEMS = [\r
  { href: "#home", label: "홈" },\r
  { href: "#product", label: "제품" },\r
  { href: "#pricing", label: "가격" },\r
  { href: "#blog", label: "블로그" },\r
] as const;\r
\r
export function NavbarDemo() {\r
  const [current, setCurrent] = useState<string>("#home");\r
  const page = ITEMS.find((item) => item.href === current)?.label;\r
\r
  return (\r
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <Navbar\r
        brand="모아"\r
        label="주 메뉴"\r
        items={ITEMS}\r
        current={current}\r
        onNavigate={setCurrent}\r
        action={\r
          <button\r
            type="button"\r
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"\r
          >\r
            시작하기\r
          </button>\r
        }\r
      />\r
      <p className="px-4 py-10 text-center text-sm text-slate-600">{page} 페이지</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};