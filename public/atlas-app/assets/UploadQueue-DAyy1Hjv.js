var e=`export type UploadStatus = "uploading" | "done" | "failed";\r
\r
export interface UploadItem {\r
  readonly id: string;\r
  readonly name: string;\r
  /** Readable size, e.g. "18MB". */\r
  readonly size: string;\r
  /** 0–100. */\r
  readonly progress: number;\r
  readonly status: UploadStatus;\r
  /** Why the upload failed, shown next to the retry button. */\r
  readonly error?: string;\r
}\r
\r
export interface UploadQueueLabels {\r
  readonly uploading: string;\r
  readonly done: string;\r
  readonly failed: string;\r
  readonly retry: string;\r
  /** Accessible name of a row's retry button, e.g. (name) => \`\${name} 다시 시도\`. */\r
  readonly retryFile: (fileName: string) => string;\r
  readonly summary: (counts: { total: number; done: number; failed: number }) => string;\r
}\r
\r
export interface UploadQueueProps {\r
  readonly items: readonly UploadItem[];\r
  readonly onRetry: (id: string) => void;\r
  readonly labels: UploadQueueLabels;\r
}\r
\r
/**\r
 * Upload list where every file keeps its own row, progress bar and outcome. A failed file\r
 * shows the reason and its own retry button; retrying restarts only that row while finished\r
 * files stay finished. States are spelled out in text and icons as well as colour.\r
 */\r
export function UploadQueue({ items, onRetry, labels }: UploadQueueProps) {\r
  const counts = {\r
    total: items.length,\r
    done: items.filter((item) => item.status === "done").length,\r
    failed: items.filter((item) => item.status === "failed").length,\r
  };\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      <ul className="space-y-2">\r
        {items.map((item) => (\r
          <li key={item.id} className="space-y-1">\r
            <p className="flex justify-between gap-2">\r
              <span className="truncate font-medium text-slate-900">{item.name}</span>\r
              <span className="shrink-0 text-xs text-slate-500">{item.size}</span>\r
            </p>\r
            <div\r
              role="progressbar"\r
              aria-label={item.name}\r
              aria-valuemin={0}\r
              aria-valuemax={100}\r
              aria-valuenow={Math.round(item.progress)}\r
              className="h-1.5 overflow-hidden rounded-full bg-slate-100"\r
            >\r
              <div\r
                className={\`h-full rounded-full transition-[width] duration-200 motion-reduce:transition-none \${item.status === "failed" ? "bg-rose-500" : item.status === "done" ? "bg-emerald-500" : "bg-blue-600"}\`}\r
                style={{ width: \`\${item.progress}%\` }}\r
              />\r
            </div>\r
            <div className="flex min-h-5 items-center justify-between gap-2 text-xs">\r
              {item.status === "uploading" && (\r
                <span className="text-slate-500 tabular-nums">\r
                  {labels.uploading} {Math.round(item.progress)}%\r
                </span>\r
              )}\r
              {item.status === "done" && (\r
                <span className="text-emerald-700">\r
                  <span aria-hidden="true">✓ </span>\r
                  {labels.done}\r
                </span>\r
              )}\r
              {item.status === "failed" && (\r
                <>\r
                  <span className="text-rose-700">\r
                    <span aria-hidden="true">! </span>\r
                    {labels.failed}\r
                    {item.error ? \` · \${item.error}\` : ""}\r
                  </span>\r
                  <button\r
                    type="button"\r
                    aria-label={labels.retryFile(item.name)}\r
                    onClick={() => onRetry(item.id)}\r
                    className="shrink-0 rounded-md border border-slate-300 px-2 py-0.5 text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
                  >\r
                    {labels.retry}\r
                  </button>\r
                </>\r
              )}\r
            </div>\r
          </li>\r
        ))}\r
      </ul>\r
      <p role="status" className="border-t border-slate-100 pt-2 text-slate-600">\r
        {labels.summary(counts)}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};