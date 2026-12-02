var e=`import { useState } from "react";\r
import { BulkActions, type BulkItem } from "@/shared/ui/patterns/bulk-actions/BulkActions";\r
\r
const FILES: readonly BulkItem[] = [\r
  { id: "march", name: "영수증_3월.pdf", detail: "1.2MB" },\r
  { id: "april", name: "영수증_4월.pdf", detail: "980KB" },\r
  { id: "contract", name: "계약서.pdf", detail: "3.4MB" },\r
  { id: "quote", name: "견적서.xlsx", detail: "64KB" },\r
];\r
\r
export function BulkActionsDemo() {\r
  const [files, setFiles] = useState(FILES);\r
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());\r
  const [last, setLast] = useState<{ verb: string; files: readonly BulkItem[] } | null>(null);\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <BulkActions\r
        items={files}\r
        selected={selected}\r
        onSelectedChange={setSelected}\r
        onAction={(action, ids) => {\r
          setLast({\r
            verb: action === "delete" ? "지웠어요" : "보관했어요",\r
            files: files.filter((file) => ids.includes(file.id)),\r
          });\r
          setFiles((current) => current.filter((file) => !ids.includes(file.id)));\r
          setSelected(new Set());\r
        }}\r
        labels={{\r
          count: (count) => \`\${count}개 선택\`,\r
          archive: "보관",\r
          delete: "삭제",\r
          clear: "선택 해제",\r
          toolbar: "선택한 파일 작업",\r
        }}\r
      />\r
      <div role="status" className="min-h-8">\r
        {last ? (\r
          <p className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-xs text-white">\r
            <span className="flex-1">\r
              파일 {last.files.length}개를 {last.verb}\r
            </span>\r
            <button\r
              type="button"\r
              onClick={() => {\r
                setFiles(FILES.filter((file) => files.includes(file) || last.files.includes(file)));\r
                setLast(null);\r
              }}\r
              className="font-semibold text-sky-300"\r
            >\r
              되돌리기\r
            </button>\r
          </p>\r
        ) : null}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};