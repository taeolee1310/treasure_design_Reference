var e=`export interface ResumePromptProps {\r
  /** What the person was doing, e.g. the course or document name. */\r
  readonly title: string;\r
  /** Where they stopped, e.g. "3강 12:40". */\r
  readonly position: string;\r
  /** How far through it, 0 to 1. */\r
  readonly progress: number;\r
  readonly onResume: () => void;\r
  readonly onRestart: () => void;\r
  readonly onDismiss: () => void;\r
  readonly labels?: {\r
    readonly heading: string;\r
    readonly stopped: (position: string) => string;\r
    readonly resume: string;\r
    readonly restart: string;\r
    readonly dismiss: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  heading: "다시 오셨네요",\r
  stopped: (position: string) => \`\${position}에서 멈췄어요\`,\r
  resume: "이어서 보기",\r
  restart: "처음부터",\r
  dismiss: "닫기",\r
};\r
\r
/**\r
 * Greets a returning person with exactly where they stopped and one button to go on,\r
 * without making them find their place again.\r
 */\r
export function ResumePrompt({\r
  title,\r
  position,\r
  progress,\r
  onResume,\r
  onRestart,\r
  onDismiss,\r
  labels = DEFAULT_LABELS,\r
}: ResumePromptProps) {\r
  const percent = Math.round(Math.min(1, Math.max(0, progress)) * 100);\r
  return (\r
    <section\r
      aria-label={labels.heading}\r
      className="relative grid gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm"\r
    >\r
      <button\r
        type="button"\r
        aria-label={labels.dismiss}\r
        onClick={onDismiss}\r
        className="absolute top-2 right-2 grid size-7 place-items-center rounded-full text-slate-400"\r
      >\r
        ×\r
      </button>\r
      <p className="text-xs text-slate-500">{labels.heading}</p>\r
      <h3 className="pr-6 font-semibold text-slate-900">{title}</h3>\r
      <p className="text-slate-600">{labels.stopped(position)}</p>\r
      <progress\r
        value={percent}\r
        max={100}\r
        aria-label={\`\${title} \${percent}%\`}\r
        className="h-1.5 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-slate-900 [&::-webkit-progress-bar]:bg-slate-200 [&::-webkit-progress-value]:bg-slate-900"\r
      />\r
      <div className="mt-1 flex gap-2">\r
        <button\r
          type="button"\r
          onClick={onResume}\r
          className="flex-1 rounded-lg bg-slate-900 px-3 py-2 font-medium text-white"\r
        >\r
          {labels.resume}\r
        </button>\r
        <button\r
          type="button"\r
          onClick={onRestart}\r
          className="rounded-lg border border-slate-300 px-3 py-2 font-medium text-slate-700"\r
        >\r
          {labels.restart}\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};