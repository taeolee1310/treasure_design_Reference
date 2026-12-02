var e=`import { useState } from "react";\r
\r
import { KeyboardShortcutsModal } from "@/shared/ui/patterns/keyboard-shortcuts-modal/KeyboardShortcutsModal";\r
\r
const SHORTCUTS = [\r
  { keys: ["⌘", "K"], description: "빠른 검색" },\r
  { keys: ["N"], description: "새 문서 만들기" },\r
  { keys: ["?"], description: "단축키 안내 열기" },\r
] as const;\r
\r
export function KeyboardShortcutsModalDemo() {\r
  const [open, setOpen] = useState(false);\r
\r
  // The trigger stays mounted under the sheet so focus can return to it on close.\r
  return (\r
    <div className="grid w-full max-w-xs place-items-center">\r
      <div\r
        inert={open}\r
        className={\`flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 [grid-area:1/1] \${open ? "invisible" : ""}\`}\r
      >\r
        <span className="text-xs text-slate-600">단축키 목록 확인</span>\r
        <button\r
          type="button"\r
          onClick={() => setOpen(true)}\r
          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          <kbd className="font-mono">?</kbd>\r
          <span>단축키 보기</span>\r
        </button>\r
      </div>\r
      <div className="w-full [grid-area:1/1]">\r
        <KeyboardShortcutsModal open={open} shortcuts={SHORTCUTS} onClose={() => setOpen(false)} />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};