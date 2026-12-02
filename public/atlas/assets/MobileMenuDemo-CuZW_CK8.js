var e=`import { useState } from "react";\r
\r
import { MobileMenu } from "@/shared/ui/patterns/mobile-menu/MobileMenu";\r
\r
const LINKS = [\r
  { href: "#home", label: "홈" },\r
  { href: "#product", label: "제품" },\r
  { href: "#pricing", label: "가격" },\r
  { href: "#blog", label: "블로그" },\r
] as const;\r
\r
export function MobileMenuDemo() {\r
  const [current, setCurrent] = useState<string>("#home");\r
  const page = LINKS.find((link) => link.href === current)?.label;\r
\r
  return (\r
    <div className="h-72 w-60 rounded-3xl border-4 border-slate-900 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-200 px-3 py-2">\r
        <span className="text-sm font-bold text-slate-900">모아</span>\r
        <MobileMenu\r
          label="주 메뉴"\r
          openLabel="메뉴 열기"\r
          closeLabel="메뉴 닫기"\r
          links={LINKS}\r
          current={current}\r
          onNavigate={setCurrent}\r
        />\r
      </header>\r
      <p className="p-5 text-sm text-slate-600">{page} 페이지</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};