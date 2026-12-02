var e=`const tones = {\r
  success: "bg-emerald-500",\r
  warning: "bg-amber-500",\r
  error: "bg-rose-600",\r
  idle: "bg-slate-400",\r
} as const;\r
\r
export type Status = keyof typeof tones;\r
\r
export interface StatusDotProps {\r
  readonly status: Status;\r
  /** Always shown next to the dot, so the state never depends on colour alone. */\r
  readonly label: string;\r
}\r
\r
/** Coloured dot with its state in words, e.g. ● 정상 / ● 지연 / ● 장애. */\r
export function StatusDot({ status, label }: StatusDotProps) {\r
  return (\r
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-700">\r
      <span\r
        aria-hidden="true"\r
        className={\`size-2 rounded-full \${tones[status]} \${status === "error" ? "ring-4 ring-rose-100" : ""}\`}\r
      />\r
      {label}\r
    </span>\r
  );\r
}\r
`;export{e as default};