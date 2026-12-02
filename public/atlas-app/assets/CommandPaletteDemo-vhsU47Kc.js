var e=`import { useState } from "react";\r
\r
import { CommandPalette, type Command } from "@/shared/ui/patterns/command-palette/CommandPalette";\r
\r
const COMMANDS: readonly Command[] = [\r
  { id: "new-doc", label: "새 문서 만들기", group: "문서", shortcut: "⌘N" },\r
  { id: "search-doc", label: "문서 검색", group: "문서", keywords: ["찾기"] },\r
  { id: "invite", label: "팀원 초대", group: "팀", keywords: ["멤버", "invite"] },\r
  { id: "members", label: "멤버 관리", group: "팀" },\r
  { id: "theme", label: "다크 모드로 전환", group: "설정", keywords: ["테마"] },\r
  { id: "settings", label: "설정 열기", group: "설정", shortcut: "⌘," },\r
];\r
\r
const RESULTS: Record<string, string> = {\r
  "new-doc": "새 문서를 만들었어요",\r
  "search-doc": "문서 검색을 열었어요",\r
  invite: "팀원 초대 창을 열었어요",\r
  members: "멤버 관리 화면을 열었어요",\r
  theme: "다크 모드로 바꿨어요",\r
  settings: "설정을 열었어요",\r
};\r
\r
export function CommandPaletteDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [result, setResult] = useState("");\r
\r
  return (\r
    <div className="flex flex-col items-center gap-3">\r
      <button\r
        type="button"\r
        aria-haspopup="dialog"\r
        onClick={() => setOpen(true)}\r
        className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"\r
      >\r
        명령 열기\r
      </button>\r
      {/* In an app, wire ⌘K with useCommandShortcut(() => setOpen((value) => !value)). */}\r
      <p className="text-xs text-slate-500">앱에서는 ⌘K로 열어요</p>\r
      <p role="status" className="min-h-5 text-xs text-slate-700">\r
        {result}\r
      </p>\r
\r
      <CommandPalette\r
        open={open}\r
        onOpenChange={setOpen}\r
        commands={COMMANDS}\r
        onRun={(id) => setResult(RESULTS[id] ?? "")}\r
        placeholder="무엇을 할까요?"\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};