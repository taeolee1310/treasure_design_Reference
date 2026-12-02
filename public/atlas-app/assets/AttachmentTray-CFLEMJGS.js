var e=`export interface Attachment {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly size: string;\r
  /** 0–1 while uploading, 1 when ready. */\r
  readonly progress: number;\r
  readonly error?: string;\r
}\r
\r
export interface AttachmentTrayProps {\r
  readonly files: readonly Attachment[];\r
  readonly onRemove: (id: string) => void;\r
  readonly removeLabel?: (name: string) => string;\r
  readonly uploadingLabel?: string;\r
}\r
\r
/**\r
 * Files waiting to go with the next message, shown above the input as chips with name,\r
 * size and upload progress. Each can be removed before sending, and a file that cannot\r
 * be sent says why right on its chip.\r
 */\r
export function AttachmentTray({\r
  files,\r
  onRemove,\r
  removeLabel = (name) => \`\${name} 빼기\`,\r
  uploadingLabel = "올리는 중",\r
}: AttachmentTrayProps) {\r
  if (files.length === 0) return null;\r
  return (\r
    <ul aria-label="첨부 파일" className="flex flex-wrap gap-2">\r
      {files.map((file) => (\r
        <li\r
          key={file.id}\r
          className={\`relative flex w-44 items-center gap-2 overflow-hidden rounded-xl border px-2 py-1.5 \${file.error ? "border-rose-300 bg-rose-50" : "border-slate-200 bg-white"}\`}\r
        >\r
          <span\r
            aria-hidden="true"\r
            className="grid size-7 shrink-0 place-items-center rounded-md bg-slate-100 text-[10px] font-bold text-slate-600 uppercase"\r
          >\r
            {file.name.split(".").pop()}\r
          </span>\r
          <span className="min-w-0 flex-1">\r
            <span className="block truncate text-xs font-medium text-slate-900">{file.name}</span>\r
            <span\r
              className={\`block text-[11px] \${file.error ? "text-rose-600" : "text-slate-500"}\`}\r
            >\r
              {file.error ??\r
                (file.progress < 1\r
                  ? \`\${uploadingLabel} \${Math.round(file.progress * 100)}%\`\r
                  : file.size)}\r
            </span>\r
          </span>\r
          <button\r
            type="button"\r
            aria-label={removeLabel(file.name)}\r
            onClick={() => onRemove(file.id)}\r
            className="grid size-6 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-200"\r
          >\r
            <span aria-hidden="true">×</span>\r
          </button>\r
          {file.progress < 1 && !file.error ? (\r
            <span\r
              aria-hidden="true"\r
              className="absolute bottom-0 left-0 h-0.5 bg-blue-600 transition-[width] motion-reduce:transition-none"\r
              style={{ width: \`\${file.progress * 100}%\` }}\r
            />\r
          ) : null}\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
`;export{e as default};