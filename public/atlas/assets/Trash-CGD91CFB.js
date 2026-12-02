var e=`export interface TrashItem {\r
  readonly id: string;\r
  readonly name: string;\r
  /** Days left before the item is deleted for good. */\r
  readonly daysLeft: number;\r
}\r
\r
export interface TrashProps {\r
  readonly items: readonly TrashItem[];\r
  readonly onRestore: (id: string) => void;\r
  readonly labels?: {\r
    readonly title: string;\r
    readonly note: string;\r
    readonly empty: string;\r
    readonly daysLeft: (days: number) => string;\r
    readonly restore: string;\r
    readonly restoreName: (name: string) => string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  title: "휴지통",\r
  note: "휴지통의 항목은 30일 뒤 영구 삭제돼요",\r
  empty: "휴지통이 비어 있어요",\r
  daysLeft: (days: number) => \`\${days}일 뒤 영구 삭제\`,\r
  restore: "복원",\r
  restoreName: (name: string) => \`\${name} 복원\`,\r
};\r
\r
/**\r
 * Deleted items wait here for a fixed time, each with the days it has left and a restore\r
 * button, so deleting does not have to ask first.\r
 */\r
export function Trash({ items, onRestore, labels = DEFAULT_LABELS }: TrashProps) {\r
  return (\r
    <section className="grid gap-2 text-sm">\r
      <h3 className="font-semibold text-slate-900">{labels.title}</h3>\r
      <p className="text-xs text-slate-500">{labels.note}</p>\r
      {items.length === 0 ? (\r
        <p className="rounded-xl border border-dashed border-slate-300 px-3 py-6 text-center text-slate-500">\r
          {labels.empty}\r
        </p>\r
      ) : (\r
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">\r
          {items.map((item) => (\r
            <li key={item.id} className="flex items-center gap-3 px-3 py-2.5">\r
              <span className="flex-1">\r
                <span className="block text-slate-900">{item.name}</span>\r
                <span\r
                  className={\`text-xs \${item.daysLeft <= 3 ? "text-rose-600" : "text-slate-500"}\`}\r
                >\r
                  {labels.daysLeft(item.daysLeft)}\r
                </span>\r
              </span>\r
              <button\r
                type="button"\r
                aria-label={labels.restoreName(item.name)}\r
                onClick={() => onRestore(item.id)}\r
                className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700"\r
              >\r
                {labels.restore}\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};