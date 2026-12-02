var e=`import { useRef } from "react";\r
\r
import { TableOfContents } from "@/shared/ui/patterns/table-of-contents/TableOfContents";\r
\r
const SECTIONS = [\r
  { id: "toc-start", label: "시작하기" },\r
  { id: "toc-install", label: "설치" },\r
  { id: "toc-usage", label: "사용법" },\r
  { id: "toc-faq", label: "자주 묻는 질문" },\r
] as const;\r
\r
export function TableOfContentsDemo() {\r
  const scrollRef = useRef<HTMLDivElement>(null);\r
\r
  return (\r
    <div className="flex h-72 w-full max-w-md gap-4 rounded-xl border border-slate-200 bg-white p-4">\r
      <div className="w-28 shrink-0">\r
        <TableOfContents label="목차" items={SECTIONS} scrollRef={scrollRef} offset={8} />\r
      </div>\r
      <div\r
        ref={scrollRef}\r
        tabIndex={0}\r
        className="flex-1 space-y-6 overflow-y-auto pr-2 text-sm leading-6 text-slate-600 focus:outline-none"\r
      >\r
        {SECTIONS.map((section) => (\r
          <section\r
            key={section.id}\r
            id={section.id}\r
            aria-labelledby={\`\${section.id}-title\`}\r
            className="scroll-mt-2"\r
          >\r
            <h3 id={\`\${section.id}-title\`} className="font-semibold text-slate-900">\r
              {section.label}\r
            </h3>\r
            <p>\r
              {section.label}에 대한 설명이에요. 스크롤하면 왼쪽 목차가 지금 읽는 부분을 따라가요.\r
            </p>\r
            <p>목차를 누르면 그 부분으로 바로 이동해요.</p>\r
          </section>\r
        ))}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};