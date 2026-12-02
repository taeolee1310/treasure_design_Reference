var e=`import { useId } from "react";\r
\r
export interface UpdatePromptProps {\r
  /** Optional updates can be skipped; required ones say why they cannot. */\r
  readonly kind: "optional" | "required";\r
  readonly version: string;\r
  readonly notes: readonly string[];\r
  readonly onUpdate: () => void;\r
  readonly onLater: () => void;\r
  readonly labels?: {\r
    readonly optionalTitle: (version: string) => string;\r
    readonly requiredTitle: (version: string) => string;\r
    readonly requiredReason: string;\r
    readonly update: string;\r
    readonly later: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  optionalTitle: (version: string) => \`새 버전(\${version})이 나왔어요\`,\r
  requiredTitle: (version: string) => \`\${version} 버전으로 업데이트해야 쓸 수 있어요\`,\r
  requiredReason: "보안 문제를 고친 버전이라 이전 버전으로는 로그인할 수 없어요",\r
  update: "업데이트",\r
  later: "나중에",\r
};\r
\r
/**\r
 * Tells what a new version brings. An optional update can wait; a required one gives the\r
 * reason instead of a dismiss button.\r
 */\r
export function UpdatePrompt({\r
  kind,\r
  version,\r
  notes,\r
  onUpdate,\r
  onLater,\r
  labels = DEFAULT_LABELS,\r
}: UpdatePromptProps) {\r
  const id = useId();\r
  const required = kind === "required";\r
  return (\r
    <section\r
      role={required ? "alertdialog" : "dialog"}\r
      aria-labelledby={\`\${id}-title\`}\r
      className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-lg"\r
    >\r
      <h3 id={\`\${id}-title\`} className="font-semibold text-slate-900">\r
        {required ? labels.requiredTitle(version) : labels.optionalTitle(version)}\r
      </h3>\r
      {required ? <p className="text-rose-700">{labels.requiredReason}</p> : null}\r
      <ul className="grid list-disc gap-1 pl-5 text-slate-600">\r
        {notes.map((line) => (\r
          <li key={line}>{line}</li>\r
        ))}\r
      </ul>\r
      <div className="flex gap-2">\r
        {required ? null : (\r
          <button\r
            type="button"\r
            onClick={onLater}\r
            className="rounded-lg border border-slate-300 px-3 py-2 font-medium text-slate-700"\r
          >\r
            {labels.later}\r
          </button>\r
        )}\r
        <button\r
          type="button"\r
          onClick={onUpdate}\r
          className="flex-1 rounded-lg bg-slate-900 px-3 py-2 font-medium text-white"\r
        >\r
          {labels.update}\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};