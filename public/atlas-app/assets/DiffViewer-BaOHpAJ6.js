var e=`export interface DiffLine {\r
  readonly id: string;\r
  readonly kind: "context" | "removed" | "added";\r
  readonly text: string;\r
}\r
\r
export interface DiffViewerProps {\r
  readonly fileName: string;\r
  readonly lines: readonly DiffLine[];\r
  readonly changedOnly?: boolean;\r
}\r
\r
const PREFIX: Readonly<Record<DiffLine["kind"], string>> = {\r
  context: " ",\r
  removed: "-",\r
  added: "+",\r
};\r
\r
const SR_LABEL: Readonly<Record<DiffLine["kind"], string>> = {\r
  context: "유지",\r
  removed: "삭제",\r
  added: "추가",\r
};\r
\r
/**\r
 * Line-by-line diff viewer highlighting removed and added lines with clear +/- markers\r
 * and screen-reader labels so changes are never conveyed by color alone.\r
 */\r
export function DiffViewer({ fileName, lines, changedOnly = false }: DiffViewerProps) {\r
  const visible = changedOnly ? lines.filter((line) => line.kind !== "context") : lines;\r
\r
  return (\r
    <section\r
      aria-label={\`변경 비교: \${fileName}\`}\r
      className="w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white"\r
    >\r
      <header className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">\r
        {fileName}\r
      </header>\r
      <ol className="divide-y divide-slate-100 font-mono text-xs">\r
        {visible.map((line) => (\r
          <li\r
            key={line.id}\r
            className={\`flex gap-2 px-3 py-1.5 \${\r
              line.kind === "added"\r
                ? "bg-emerald-50 text-emerald-900"\r
                : line.kind === "removed"\r
                  ? "bg-rose-50 text-rose-900"\r
                  : "text-slate-600"\r
            }\`}\r
          >\r
            <span aria-hidden="true" className="w-3 shrink-0 font-bold select-none">\r
              {PREFIX[line.kind]}\r
            </span>\r
            <span className="sr-only">{SR_LABEL[line.kind]}: </span>\r
            <span className="min-w-0 truncate">{line.text}</span>\r
          </li>\r
        ))}\r
      </ol>\r
    </section>\r
  );\r
}\r
`;export{e as default};