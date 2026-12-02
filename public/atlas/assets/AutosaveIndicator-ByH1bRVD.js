var e=`export type AutosaveStatus = "idle" | "saving" | "saved" | "offline";\r
\r
export interface AutosaveIndicatorProps {\r
  readonly status: AutosaveStatus;\r
  readonly labels?: {\r
    readonly idle: string;\r
    readonly saving: string;\r
    readonly saved: string;\r
    readonly offline: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  idle: "",\r
  saving: "저장 중…",\r
  saved: "방금 저장됨",\r
  offline: "연결이 끊겨 이 기기에만 저장했어요",\r
};\r
\r
const DOT: Record<AutosaveStatus, string> = {\r
  idle: "bg-transparent",\r
  saving: "bg-amber-400 animate-pulse motion-reduce:animate-none",\r
  saved: "bg-emerald-500",\r
  offline: "bg-slate-400",\r
};\r
\r
/**\r
 * One quiet line next to an editor that says whether the latest change is saved, so no\r
 * save button is needed and nobody wonders if leaving is safe.\r
 */\r
export function AutosaveIndicator({ status, labels = DEFAULT_LABELS }: AutosaveIndicatorProps) {\r
  return (\r
    <p role="status" className="flex min-h-5 items-center gap-1.5 text-xs text-slate-500">\r
      <span aria-hidden="true" className={\`size-1.5 rounded-full \${DOT[status]}\`} />\r
      {labels[status]}\r
    </p>\r
  );\r
}\r
`;export{e as default};