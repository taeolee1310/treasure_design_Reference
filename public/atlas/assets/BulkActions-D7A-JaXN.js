var e=`export interface BulkItem {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly detail?: string;\r
}\r
\r
export interface BulkActionsProps {\r
  readonly items: readonly BulkItem[];\r
  readonly selected: ReadonlySet<string>;\r
  readonly onSelectedChange: (selected: ReadonlySet<string>) => void;\r
  /** Called with the chosen action and the selected ids. */\r
  readonly onAction: (action: "archive" | "delete", ids: readonly string[]) => void;\r
  readonly labels?: {\r
    readonly count: (count: number) => string;\r
    readonly archive: string;\r
    readonly delete: string;\r
    readonly clear: string;\r
    readonly toolbar: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  count: (count: number) => \`\${count}개 선택\`,\r
  archive: "보관",\r
  delete: "삭제",\r
  clear: "선택 해제",\r
  toolbar: "선택한 항목 작업",\r
};\r
\r
/**\r
 * A list where checking rows brings up one bar of actions for all of them, with the count\r
 * the action will touch always in view.\r
 */\r
export function BulkActions({\r
  items,\r
  selected,\r
  onSelectedChange,\r
  onAction,\r
  labels = DEFAULT_LABELS,\r
}: BulkActionsProps) {\r
  const ids = items.filter((item) => selected.has(item.id)).map((item) => item.id);\r
  const toggle = (id: string, checked: boolean) => {\r
    const next = new Set(selected);\r
    if (checked) next.add(id);\r
    else next.delete(id);\r
    onSelectedChange(next);\r
  };\r
  return (\r
    <div className="grid gap-2 text-sm">\r
      <div\r
        role="toolbar"\r
        aria-label={labels.toolbar}\r
        hidden={ids.length === 0}\r
        className="flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-white"\r
      >\r
        <span className="flex-1 text-xs" aria-live="polite">\r
          {labels.count(ids.length)}\r
        </span>\r
        <button\r
          type="button"\r
          onClick={() => onAction("archive", ids)}\r
          className="rounded-md px-2 py-1 text-xs"\r
        >\r
          {labels.archive}\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => onAction("delete", ids)}\r
          className="rounded-md bg-rose-500 px-2 py-1 text-xs font-medium"\r
        >\r
          {labels.delete}\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => onSelectedChange(new Set())}\r
          className="rounded-md px-2 py-1 text-xs text-slate-300"\r
        >\r
          {labels.clear}\r
        </button>\r
      </div>\r
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">\r
        {items.map((item) => (\r
          <li key={item.id}>\r
            <label className="flex items-center gap-3 px-3 py-2.5 has-checked:bg-slate-50">\r
              <input\r
                type="checkbox"\r
                checked={selected.has(item.id)}\r
                onChange={(event) => toggle(item.id, event.target.checked)}\r
              />\r
              <span className="flex-1 text-slate-900">{item.name}</span>\r
              {item.detail ? <span className="text-xs text-slate-500">{item.detail}</span> : null}\r
            </label>\r
          </li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};