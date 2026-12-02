var e=`import { useState } from "react";\r
\r
import { SlashCommandMenu } from "@/shared/ui/patterns/slash-command-menu/SlashCommandMenu";\r
\r
const COMMANDS = [\r
  { id: "heading", label: "제목", hint: "큰 글씨 소제목", keywords: ["heading", "h2"] },\r
  { id: "todo", label: "할 일 목록", hint: "체크 상자", keywords: ["체크", "todo"] },\r
  { id: "table", label: "표", hint: "행과 열", keywords: ["table", "그리드"] },\r
  { id: "divider", label: "구분선", hint: "가로줄", keywords: ["divider", "hr"] },\r
  { id: "quote", label: "인용", hint: "들여 쓴 문단", keywords: ["quote"] },\r
];\r
\r
type Block = { readonly id: number; readonly kind: string; readonly text?: string };\r
\r
function BlockView({ block }: { block: Block }) {\r
  switch (block.kind) {\r
    case "heading":\r
      return <p className="text-base font-semibold text-slate-900">제목</p>;\r
    case "todo":\r
      return (\r
        <label className="flex items-center gap-2 text-slate-700">\r
          <input type="checkbox" /> 할 일\r
        </label>\r
      );\r
    case "table":\r
      return (\r
        <div\r
          role="table"\r
          aria-label="새 표"\r
          className="grid w-40 grid-cols-3 border-t border-l border-slate-300"\r
        >\r
          {Array.from({ length: 6 }, (_, index) => (\r
            <span key={index} role="cell" className="h-5 border-r border-b border-slate-300" />\r
          ))}\r
        </div>\r
      );\r
    case "divider":\r
      return <hr className="border-slate-300" />;\r
    case "quote":\r
      return <p className="border-l-2 border-slate-300 pl-2 text-slate-600">인용</p>;\r
    default:\r
      return <p className="text-slate-700">{block.text}</p>;\r
  }\r
}\r
\r
export function SlashCommandMenuDemo() {\r
  const [blocks, setBlocks] = useState<readonly Block[]>([\r
    { id: 0, kind: "text", text: "12월 1일 · 디자인팀" },\r
  ]);\r
  const add = (kind: string, text?: string) =>\r
    setBlocks((current) => [...current, { id: current.length, kind, text }]);\r
\r
  return (\r
    <section className="h-72 w-80 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="px-2 text-sm font-semibold text-slate-900">주간 회의록</h3>\r
      <ul className="mt-2 max-h-28 space-y-2 overflow-y-auto px-2 text-sm">\r
        {blocks.map((block) => (\r
          <li key={block.id}>\r
            <BlockView block={block} />\r
          </li>\r
        ))}\r
      </ul>\r
      <div className="mt-1">\r
        <SlashCommandMenu\r
          commands={COMMANDS}\r
          onCommand={(id) => add(id)}\r
          onText={(text) => add("text", text)}\r
          labels={{\r
            input: "본문",\r
            placeholder: "/를 입력해 블록 추가",\r
            menu: "블록 명령",\r
            empty: "일치하는 명령이 없어요",\r
            count: (count) => \`명령 \${count}개\`,\r
          }}\r
        />\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};