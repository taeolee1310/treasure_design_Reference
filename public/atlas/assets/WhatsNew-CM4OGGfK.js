var e=`import { useId } from "react";\r
\r
export interface WhatsNewItem {\r
  readonly title: string;\r
  readonly body: string;\r
}\r
\r
export interface WhatsNewProps {\r
  readonly version: string;\r
  readonly items: readonly WhatsNewItem[];\r
  readonly onClose: () => void;\r
  readonly title?: string;\r
  readonly closeLabel?: string;\r
}\r
\r
/**\r
 * Short list of what changed in an update, shown once after it. Three items at most,\r
 * each a benefit in plain words, and one button to close it.\r
 */\r
export function WhatsNew({\r
  version,\r
  items,\r
  onClose,\r
  title = "새로워진 점",\r
  closeLabel = "확인",\r
}: WhatsNewProps) {\r
  const id = useId();\r
  return (\r
    <section role="dialog" aria-labelledby={id} className="rounded-2xl bg-white p-5 shadow-xl">\r
      <div className="flex items-baseline justify-between gap-2">\r
        <h2 id={id} className="text-lg font-bold text-slate-900">\r
          {title}\r
        </h2>\r
        <p className="text-xs text-slate-500">{version}</p>\r
      </div>\r
      <ul className="mt-3 grid gap-3 border-t border-slate-100 pt-3">\r
        {items.map((item) => (\r
          <li key={item.title}>\r
            <span className="block text-sm font-semibold text-slate-900">{item.title}</span>\r
            <span className="block text-xs text-slate-600">{item.body}</span>\r
          </li>\r
        ))}\r
      </ul>\r
      <button\r
        type="button"\r
        autoFocus\r
        onClick={onClose}\r
        className="mt-4 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {closeLabel}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};