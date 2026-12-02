var e=`import { useId, useState } from "react";\r
\r
export interface TypeToConfirmProps {\r
  /** The exact text to type, usually the name of what is being deleted. */\r
  readonly target: string;\r
  /** What goes away with it, one line each. */\r
  readonly consequences: readonly string[];\r
  readonly onConfirm: () => void;\r
  readonly labels?: {\r
    readonly title: string;\r
    readonly prompt: (target: string) => string;\r
    readonly confirm: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  title: "정말 지울까요?",\r
  prompt: (target: string) => \`지우려면 \${target}을(를) 입력하세요\`,\r
  confirm: "영구 삭제",\r
};\r
\r
/**\r
 * A destructive action that only unlocks once the user types the name of what they are\r
 * deleting, after reading what goes with it.\r
 */\r
export function TypeToConfirm({\r
  target,\r
  consequences,\r
  onConfirm,\r
  labels = DEFAULT_LABELS,\r
}: TypeToConfirmProps) {\r
  const id = useId();\r
  const [value, setValue] = useState("");\r
  const matches = value.trim() === target;\r
  return (\r
    <section\r
      role="alertdialog"\r
      aria-labelledby={\`\${id}-title\`}\r
      aria-describedby={\`\${id}-list\`}\r
      className="grid gap-3 text-sm"\r
    >\r
      <h3 id={\`\${id}-title\`} className="font-semibold text-slate-900">\r
        {labels.title}\r
      </h3>\r
      <ul id={\`\${id}-list\`} className="grid list-disc gap-1 pl-5 text-slate-600">\r
        {consequences.map((line) => (\r
          <li key={line}>{line}</li>\r
        ))}\r
      </ul>\r
      <label className="grid gap-1 text-slate-700">\r
        {labels.prompt(target)}\r
        <input\r
          value={value}\r
          onChange={(event) => setValue(event.target.value)}\r
          autoComplete="off"\r
          spellCheck={false}\r
          className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900"\r
        />\r
      </label>\r
      <button\r
        type="button"\r
        disabled={!matches}\r
        onClick={onConfirm}\r
        className="rounded-lg bg-rose-600 px-3 py-2 font-medium text-white disabled:bg-slate-200 disabled:text-slate-400"\r
      >\r
        {labels.confirm}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};