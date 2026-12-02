var e=`export type ProgressToastStatus = "running" | "done" | "error";\r
\r
export interface ProgressToastProps {\r
  /** What is in progress, e.g. "회의록.pdf 올리는 중". */\r
  readonly title: string;\r
  /** 0–100. */\r
  readonly progress: number;\r
  readonly status: ProgressToastStatus;\r
  /** Short result line shown when done or failed, e.g. "올리기 완료". */\r
  readonly resultText?: string;\r
  readonly onCancel?: () => void;\r
  readonly cancelLabel?: string;\r
}\r
\r
const barColor: Record<ProgressToastStatus, string> = {\r
  running: "bg-blue-500",\r
  done: "bg-emerald-500",\r
  error: "bg-rose-500",\r
};\r
\r
/**\r
 * Toast that stays while a long task (upload, export) runs, shows its progress and can\r
 * cancel it. Position it yourself (e.g. fixed bottom right). The text lives in a polite\r
 * status region; the bar is a progressbar with the current value.\r
 */\r
export function ProgressToast({\r
  title,\r
  progress,\r
  status,\r
  resultText,\r
  onCancel,\r
  cancelLabel = "취소",\r
}: ProgressToastProps) {\r
  const value = Math.round(Math.min(100, Math.max(0, progress)));\r
\r
  return (\r
    <div className="w-72 rounded-xl bg-slate-900 p-4 text-sm text-white shadow-lg">\r
      <div className="flex items-center justify-between gap-3">\r
        <p role="status" className="flex-1">\r
          {status === "running" ? \`\${title} \${value}%\` : resultText}\r
        </p>\r
        {status === "running" && onCancel ? (\r
          <button\r
            type="button"\r
            onClick={onCancel}\r
            className="shrink-0 rounded-md px-2 py-1 font-semibold text-slate-300 hover:bg-white/10 hover:text-white"\r
          >\r
            {cancelLabel}\r
          </button>\r
        ) : null}\r
      </div>\r
      <div\r
        role="progressbar"\r
        aria-label={title}\r
        aria-valuemin={0}\r
        aria-valuemax={100}\r
        aria-valuenow={value}\r
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15"\r
      >\r
        <div\r
          className={\`h-full origin-left rounded-full transition-transform duration-300 ease-linear motion-reduce:transition-none \${barColor[status]}\`}\r
          style={{ transform: \`scaleX(\${value / 100})\` }}\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};