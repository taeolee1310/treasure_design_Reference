var e=`import type { ReactNode } from "react";\r
\r
const tones = {\r
  note: {\r
    label: "참고",\r
    icon: "i",\r
    box: "border-sky-200 bg-sky-50 text-sky-950",\r
    mark: "bg-sky-600",\r
  },\r
  tip: {\r
    label: "팁",\r
    icon: "✓",\r
    box: "border-emerald-200 bg-emerald-50 text-emerald-950",\r
    mark: "bg-emerald-600",\r
  },\r
  warning: {\r
    label: "주의",\r
    icon: "!",\r
    box: "border-amber-200 bg-amber-50 text-amber-950",\r
    mark: "bg-amber-500",\r
  },\r
} as const;\r
\r
export type CalloutTone = keyof typeof tones;\r
\r
export interface CalloutProps {\r
  readonly tone?: CalloutTone;\r
  /** Defaults to the tone name (참고, 팁, 주의), so the kind is never conveyed by colour alone. */\r
  readonly title?: string;\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Highlighted aside inside body content: a note, a tip or a warning about the text\r
 * around it. It is part of the reading flow (role="note"), not a live announcement.\r
 */\r
export function Callout({ tone = "note", title, children }: CalloutProps) {\r
  const style = tones[tone];\r
  return (\r
    <aside role="note" className={\`flex gap-3 rounded-xl border px-4 py-3 text-sm \${style.box}\`}>\r
      <span\r
        aria-hidden="true"\r
        className={\`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-xs font-bold text-white \${style.mark}\`}\r
      >\r
        {style.icon}\r
      </span>\r
      <div>\r
        <p className="font-semibold">{title ?? style.label}</p>\r
        <div className="mt-0.5 leading-6 opacity-90">{children}</div>\r
      </div>\r
    </aside>\r
  );\r
}\r
`;export{e as default};