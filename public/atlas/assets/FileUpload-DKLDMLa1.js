var e=`import { useId, useState, type DragEvent } from "react";\r
\r
export interface FileUploadProps {\r
  readonly label: string;\r
  readonly files: readonly File[];\r
  readonly onChange: (files: readonly File[]) => void;\r
  /** Same format as the input's accept attribute, e.g. "image/*". */\r
  readonly accept?: string;\r
  readonly maxSizeMb?: number;\r
  readonly hint?: string;\r
  readonly dropLabel?: string;\r
  readonly browseLabel?: string;\r
  /** Message for a rejected file. */\r
  readonly rejectText?: (file: File) => string;\r
}\r
\r
const formatSize = (bytes: number) =>\r
  bytes < 1024 * 1024\r
    ? \`\${Math.max(1, Math.round(bytes / 1024))}KB\`\r
    : \`\${(bytes / 1024 / 1024).toFixed(1)}MB\`;\r
\r
function matchesAccept(file: File, accept?: string) {\r
  if (!accept) return true;\r
  return accept.split(",").some((rule) => {\r
    const pattern = rule.trim();\r
    if (pattern.endsWith("/*")) return file.type.startsWith(pattern.slice(0, -1));\r
    if (pattern.startsWith(".")) return file.name.toLowerCase().endsWith(pattern.toLowerCase());\r
    return file.type === pattern;\r
  });\r
}\r
\r
/**\r
 * Drop zone that also works as a regular file button. Dragging over it highlights it,\r
 * rejected files (type or size) get a message, and every added file can be removed.\r
 * The visible label wraps a real file input, so keyboard and screen reader users use it\r
 * like any button.\r
 */\r
export function FileUpload({\r
  label,\r
  files,\r
  onChange,\r
  accept,\r
  maxSizeMb = 5,\r
  hint,\r
  dropLabel = "여기로 끌어다 놓거나",\r
  browseLabel = "파일 고르기",\r
  rejectText = (file) => \`\${file.name}은(는) 올릴 수 없어요\`,\r
}: FileUploadProps) {\r
  const id = useId();\r
  const [dragging, setDragging] = useState(false);\r
  const [errors, setErrors] = useState<readonly string[]>([]);\r
\r
  function add(list: FileList | null) {\r
    if (!list) return;\r
    const accepted: File[] = [];\r
    const rejected: string[] = [];\r
    for (const file of Array.from(list)) {\r
      if (matchesAccept(file, accept) && file.size <= maxSizeMb * 1024 * 1024) accepted.push(file);\r
      else rejected.push(rejectText(file));\r
    }\r
    setErrors(rejected);\r
    if (accepted.length > 0) onChange([...files, ...accepted]);\r
  }\r
\r
  function handleDrop(event: DragEvent<HTMLLabelElement>) {\r
    event.preventDefault();\r
    setDragging(false);\r
    add(event.dataTransfer.files);\r
  }\r
\r
  return (\r
    <div>\r
      <span className="text-sm font-medium text-slate-800">{label}</span>\r
      <label\r
        htmlFor={id}\r
        onDragOver={(event) => {\r
          event.preventDefault();\r
          setDragging(true);\r
        }}\r
        onDragLeave={() => setDragging(false)}\r
        onDrop={handleDrop}\r
        className={\`mt-1.5 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-4 py-6 text-center text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-blue-600/30 \${\r
          dragging ? "border-blue-600 bg-blue-50" : "border-slate-300 bg-white hover:bg-slate-50"\r
        }\`}\r
      >\r
        <span className="text-slate-600">{dropLabel}</span>\r
        <span className="mt-1 font-semibold text-blue-700 underline underline-offset-2">\r
          {browseLabel}\r
        </span>\r
        {hint ? <span className="mt-2 text-xs text-slate-500">{hint}</span> : null}\r
        <input\r
          id={id}\r
          type="file"\r
          multiple\r
          accept={accept}\r
          aria-label={\`\${label} \${browseLabel}\`}\r
          onChange={(event) => {\r
            add(event.target.files);\r
            event.target.value = "";\r
          }}\r
          className="sr-only"\r
        />\r
      </label>\r
      <div role="status" className="mt-2 text-xs text-rose-600">\r
        {errors.map((error) => (\r
          <p key={error}>{error}</p>\r
        ))}\r
      </div>\r
      {files.length > 0 ? (\r
        <ul className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-sm">\r
          {files.map((file, index) => (\r
            <li\r
              key={\`\${file.name}-\${index}\`}\r
              className="flex items-center justify-between gap-3 px-3 py-2"\r
            >\r
              <span className="min-w-0 truncate text-slate-800">{file.name}</span>\r
              <span className="flex shrink-0 items-center gap-2 text-xs text-slate-500">\r
                {formatSize(file.size)}\r
                <button\r
                  type="button"\r
                  aria-label={\`\${file.name} 삭제\`}\r
                  onClick={() => onChange(files.filter((_, itemIndex) => itemIndex !== index))}\r
                  className="grid size-6 place-items-center rounded-full hover:bg-slate-100 hover:text-slate-800"\r
                >\r
                  <span aria-hidden="true">×</span>\r
                </button>\r
              </span>\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};