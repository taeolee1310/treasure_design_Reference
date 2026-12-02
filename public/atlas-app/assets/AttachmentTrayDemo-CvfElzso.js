var e=`import { useEffect, useState, type ChangeEvent } from "react";\r
import {\r
  AttachmentTray,\r
  type Attachment,\r
} from "@/shared/ui/patterns/file-attachment/AttachmentTray";\r
\r
const LIMIT = 10 * 1024 * 1024;\r
const START: readonly Attachment[] = [\r
  { id: "minutes", name: "회의록.pdf", size: "1.2MB", progress: 0.2 },\r
  { id: "photo", name: "사진.png", size: "14MB", progress: 0, error: "10MB를 넘어요" },\r
];\r
\r
function sizeText(bytes: number) {\r
  return bytes > 1024 * 1024\r
    ? \`\${(bytes / 1024 / 1024).toFixed(1)}MB\`\r
    : \`\${Math.ceil(bytes / 1024)}KB\`;\r
}\r
\r
export function AttachmentTrayDemo() {\r
  const [files, setFiles] = useState(START);\r
  const uploading = files.some((file) => file.progress < 1 && !file.error);\r
\r
  useEffect(() => {\r
    if (!uploading) return;\r
    const timer = window.setInterval(\r
      () =>\r
        setFiles((list) =>\r
          list.map((file) =>\r
            file.error || file.progress >= 1\r
              ? file\r
              : { ...file, progress: Math.min(1, file.progress + 0.2) },\r
          ),\r
        ),\r
      300,\r
    );\r
    return () => window.clearInterval(timer);\r
  }, [uploading]);\r
\r
  function add(event: ChangeEvent<HTMLInputElement>) {\r
    const picked = Array.from(event.target.files ?? []);\r
    setFiles((list) => [\r
      ...list,\r
      ...picked.map((file, index) => ({\r
        id: \`\${file.name}-\${Date.now()}-\${index}\`,\r
        name: file.name,\r
        size: sizeText(file.size),\r
        progress: 0,\r
        error: file.size > LIMIT ? "10MB를 넘어요" : undefined,\r
      })),\r
    ]);\r
    event.target.value = "";\r
  }\r
\r
  const blocked = uploading || files.some((file) => file.error);\r
  return (\r
    <section className="grid w-80 gap-2 rounded-3xl border border-slate-200 bg-white p-3">\r
      <AttachmentTray\r
        files={files}\r
        onRemove={(id) => setFiles((list) => list.filter((file) => file.id !== id))}\r
        removeLabel={(name) => \`\${name} 빼기\`}\r
        uploadingLabel="올리는 중"\r
      />\r
      <div className="flex items-center gap-2 rounded-2xl border border-slate-300 p-2">\r
        <label className="cursor-pointer rounded-lg px-2 py-1 text-xs text-slate-700 hover:bg-slate-100">\r
          파일 추가\r
          <input type="file" multiple onChange={add} className="sr-only" />\r
        </label>\r
        <span className="flex-1 text-sm text-slate-400">이 자료로 요약해 줘</span>\r
        <button\r
          type="button"\r
          disabled={blocked}\r
          className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white disabled:bg-slate-300"\r
        >\r
          보내기\r
        </button>\r
      </div>\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {files.some((file) => file.error)\r
          ? "보낼 수 없는 파일을 빼 주세요"\r
          : uploading\r
            ? "파일을 올리는 중이에요"\r
            : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};