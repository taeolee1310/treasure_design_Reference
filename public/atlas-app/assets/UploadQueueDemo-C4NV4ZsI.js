var e=`import { useEffect, useState } from "react";\r
\r
import { UploadQueue, type UploadItem } from "@/shared/ui/patterns/upload-queue/UploadQueue";\r
\r
interface QueuedFile extends UploadItem {\r
  /** Percent added per tick. */\r
  readonly speed: number;\r
  /** The first attempt stops here and fails; a retry goes through. */\r
  readonly failAt?: number;\r
}\r
\r
const FILES: readonly QueuedFile[] = [\r
  { id: "minutes", name: "회의록.pdf", size: "1.2MB", progress: 0, status: "uploading", speed: 20 },\r
  {\r
    id: "photos",\r
    name: "현장 사진.zip",\r
    size: "18MB",\r
    progress: 0,\r
    status: "uploading",\r
    speed: 10,\r
    failAt: 60,\r
  },\r
  { id: "quote", name: "견적서.xlsx", size: "0.4MB", progress: 0, status: "uploading", speed: 25 },\r
];\r
\r
const TICK_MS = 250;\r
\r
function advance(file: QueuedFile): QueuedFile {\r
  if (file.status !== "uploading") return file;\r
  const progress = Math.min(100, file.progress + file.speed);\r
  if (file.failAt !== undefined && progress >= file.failAt) {\r
    return { ...file, progress: file.failAt, status: "failed", error: "연결이 끊겼어요" };\r
  }\r
  return { ...file, progress, status: progress >= 100 ? "done" : "uploading" };\r
}\r
\r
export function UploadQueueDemo() {\r
  const [files, setFiles] = useState(FILES);\r
  const isUploading = files.some((file) => file.status === "uploading");\r
\r
  useEffect(() => {\r
    if (!isUploading) return;\r
    const timer = window.setInterval(() => setFiles((current) => current.map(advance)), TICK_MS);\r
    return () => window.clearInterval(timer);\r
  }, [isUploading]);\r
\r
  function retry(id: string) {\r
    setFiles((current) =>\r
      current.map((file) =>\r
        file.id === id\r
          ? { ...file, progress: 0, status: "uploading", error: undefined, failAt: undefined }\r
          : file,\r
      ),\r
    );\r
  }\r
\r
  return (\r
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-base font-semibold text-slate-900">파일 업로드</h3>\r
      <UploadQueue\r
        items={files}\r
        onRetry={retry}\r
        labels={{\r
          uploading: "업로드 중",\r
          done: "완료",\r
          failed: "실패",\r
          retry: "다시 시도",\r
          retryFile: (name) => \`\${name} 다시 시도\`,\r
          summary: ({ total, done, failed }) =>\r
            \`\${total}개 중 \${done}개 완료\${failed > 0 ? \` · \${failed}개 실패\` : ""}\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};