var e=`const tones = {\r
  slate: "bg-slate-100 text-slate-700",\r
  blue: "bg-blue-50 text-blue-800",\r
  green: "bg-emerald-50 text-emerald-800",\r
  amber: "bg-amber-50 text-amber-800",\r
} as const;\r
\r
export interface TagProps {\r
  readonly children: string;\r
  readonly tone?: keyof typeof tones;\r
  /** Shows a remove button named "<tag> 태그 빼기". */\r
  readonly onRemove?: () => void;\r
  readonly removeLabel?: (tag: string) => string;\r
}\r
\r
/** Small label that classifies something (분류, 주제). Optionally removable. */\r
export function Tag({\r
  children,\r
  tone = "slate",\r
  onRemove,\r
  removeLabel = (tag) => \`\${tag} 태그 빼기\`,\r
}: TagProps) {\r
  return (\r
    <span\r
      className={\`inline-flex h-6 items-center gap-1 rounded-md px-2 text-xs font-medium \${tones[tone]}\`}\r
    >\r
      {children}\r
      {onRemove ? (\r
        <button\r
          type="button"\r
          aria-label={removeLabel(children)}\r
          onClick={onRemove}\r
          className="-mr-1 grid size-4 place-items-center rounded hover:bg-black/10 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          <span aria-hidden="true">×</span>\r
        </button>\r
      ) : null}\r
    </span>\r
  );\r
}\r
`;export{e as default};