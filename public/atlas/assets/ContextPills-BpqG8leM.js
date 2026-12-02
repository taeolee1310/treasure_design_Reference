var e=`export interface ContextItem {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly kind: "file" | "memory";\r
}\r
\r
export interface ContextPillBarProps {\r
  readonly items: readonly ContextItem[];\r
  readonly onRemove: (id: string) => void;\r
  readonly onRestore?: () => void;\r
  readonly hasRemoved?: boolean;\r
}\r
\r
/**\r
 * Displays the files and memories currently included in an AI prompt as removable chips so\r
 * users can inspect and prune context before sending a message.\r
 */\r
export function ContextPillBar({\r
  items,\r
  onRemove,\r
  onRestore,\r
  hasRemoved = false,\r
}: ContextPillBarProps) {\r
  return (\r
    <div className="space-y-2">\r
      <div className="flex items-center justify-between text-xs text-slate-500">\r
        <span>참조 중 {items.length}개</span>\r
        {hasRemoved && onRestore ? (\r
          <button\r
            type="button"\r
            onClick={onRestore}\r
            className="text-blue-700 underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            되살리기\r
          </button>\r
        ) : null}\r
      </div>\r
\r
      <ul aria-label="참조 컨텍스트" className="flex flex-wrap gap-1.5">\r
        {items.map((item) => (\r
          <li\r
            key={item.id}\r
            className={\`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium \${\r
              item.kind === "memory"\r
                ? "border-violet-200 bg-violet-50 text-violet-900"\r
                : "border-slate-200 bg-slate-50 text-slate-800"\r
            }\`}\r
          >\r
            <span>{item.label}</span>\r
            <button\r
              type="button"\r
              aria-label={\`\${item.label} 제외\`}\r
              onClick={() => onRemove(item.id)}\r
              className="ml-0.5 rounded-full px-1 text-slate-500 hover:bg-black/5 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              ×\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};