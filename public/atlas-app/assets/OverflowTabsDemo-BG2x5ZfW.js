var e=`import { useId, useState } from "react";\r
\r
import { OverflowTabs } from "@/shared/ui/patterns/overflow-tabs/OverflowTabs";\r
\r
const TABS = [\r
  { id: "overview", label: "개요" },\r
  { id: "comments", label: "댓글" },\r
  { id: "files", label: "파일" },\r
  { id: "activity", label: "활동 기록" },\r
  { id: "settings", label: "설정" },\r
] as const;\r
\r
type TabId = (typeof TABS)[number]["id"];\r
\r
const CONTENT: Readonly<Record<TabId, string>> = {\r
  overview: "출시 일정과 담당자를 정리한 문서예요.",\r
  comments: "새 댓글 2개가 있어요.",\r
  files: "첨부 파일 4개",\r
  activity: "오늘 오전 10시, 김서연 님이 일정을 수정했어요.",\r
  settings: "공유 범위: 팀원만",\r
};\r
\r
export function OverflowTabsDemo() {\r
  const widthId = useId();\r
  const [width, setWidth] = useState(340);\r
  const [selected, setSelected] = useState<TabId>("overview");\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-4">\r
      <div className="flex items-center gap-3 text-sm text-slate-600">\r
        <label htmlFor={widthId} className="shrink-0">\r
          패널 폭\r
        </label>\r
        <input\r
          id={widthId}\r
          type="range"\r
          min={240}\r
          max={340}\r
          step={10}\r
          value={width}\r
          onChange={(event) => setWidth(Number(event.target.value))}\r
          className="w-full accent-slate-900"\r
        />\r
        <output htmlFor={widthId} className="w-12 shrink-0 text-right tabular-nums">\r
          {width}px\r
        </output>\r
      </div>\r
\r
      <section style={{ width }} className="rounded-xl border border-slate-200 bg-white px-3 pt-2">\r
        <h3 className="px-1 pb-1 text-base font-semibold text-slate-900">출시 일정</h3>\r
        <OverflowTabs\r
          label="문서 메뉴"\r
          tabs={TABS}\r
          selected={selected}\r
          onSelect={(id) => setSelected(id as TabId)}\r
          moreLabel="더 보기"\r
          moreSelectedLabel={(tab) => \`더 보기, \${tab} 선택됨\`}\r
        >\r
          <p className="px-1 text-sm text-slate-700">{CONTENT[selected]}</p>\r
        </OverflowTabs>\r
      </section>\r
    </div>\r
  );\r
}\r
`;export{e as default};