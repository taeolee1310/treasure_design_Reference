var e=`import { useState } from "react";\r
\r
import { ContextMenu } from "@/shared/ui/patterns/context-menu/ContextMenu";\r
\r
const FILES = ["사진.png", "회의록.pdf", "예산.xlsx"] as const;\r
\r
const RESULTS: Record<string, (file: string) => string> = {\r
  open: (file) => \`\${file} 파일을 열었어요\`,\r
  download: (file) => \`\${file} 파일을 다운로드했어요\`,\r
  link: (file) => \`\${file} 링크를 복사했어요\`,\r
  delete: (file) => \`\${file} 파일을 삭제했어요\`,\r
};\r
\r
export function ContextMenuDemo() {\r
  const [result, setResult] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-3">\r
      <p className="text-center text-xs text-slate-500">\r
        파일을 우클릭하거나 길게 눌러 보세요. 키보드는 Shift+F10.\r
      </p>\r
      <ul className="grid grid-cols-3 gap-2">\r
        {FILES.map((file) => (\r
          <li key={file}>\r
            <ContextMenu\r
              label={\`\${file} 메뉴\`}\r
              items={[\r
                { id: "open", label: "열기" },\r
                { id: "download", label: "다운로드" },\r
                { id: "link", label: "링크 복사" },\r
                { id: "delete", label: "삭제", tone: "danger", separatorBefore: true },\r
              ]}\r
              onSelect={(id) => setResult(RESULTS[id]?.(file) ?? "")}\r
            >\r
              <button\r
                type="button"\r
                className="flex w-full flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-4 text-xs text-slate-700 hover:border-slate-300"\r
              >\r
                <span\r
                  aria-hidden="true"\r
                  className="grid size-9 place-items-center rounded-lg bg-slate-100 text-slate-500"\r
                >\r
                  ▤\r
                </span>\r
                {file}\r
              </button>\r
            </ContextMenu>\r
          </li>\r
        ))}\r
      </ul>\r
      <p role="status" className="min-h-5 text-center text-xs text-slate-500">\r
        {result}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};