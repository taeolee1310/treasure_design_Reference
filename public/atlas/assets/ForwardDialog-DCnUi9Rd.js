var e=`import { useId, useState } from "react";\r
\r
export interface ForwardContact {\r
  readonly id: string;\r
  readonly name: string;\r
}\r
\r
export interface ForwardDialogProps {\r
  readonly title: string;\r
  readonly contacts: readonly ForwardContact[];\r
  readonly onSend: (ids: readonly string[], note: string) => void;\r
  readonly onClose: () => void;\r
  readonly searchLabel?: string;\r
  readonly noteLabel?: string;\r
  readonly sendLabel?: (count: number) => string;\r
  readonly closeLabel?: string;\r
}\r
\r
/**\r
 * Picker for sending an existing item on: search, tick several people, add an\r
 * optional note, then one send button that says how many will get it.\r
 */\r
export function ForwardDialog({\r
  title,\r
  contacts,\r
  onSend,\r
  onClose,\r
  searchLabel = "이름 검색",\r
  noteLabel = "메시지 덧붙이기",\r
  sendLabel = (count) => \`\${count}명에게 보내기\`,\r
  closeLabel = "닫기",\r
}: ForwardDialogProps) {\r
  const id = useId();\r
  const [query, setQuery] = useState("");\r
  const [picked, setPicked] = useState<readonly string[]>([]);\r
  const [note, setNote] = useState("");\r
  const shown = contacts.filter((contact) => contact.name.includes(query.trim()));\r
\r
  return (\r
    <section\r
      role="dialog"\r
      aria-labelledby={id}\r
      className="grid gap-2 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-200"\r
    >\r
      <h2 id={id} className="text-base font-bold text-slate-900">\r
        {title}\r
      </h2>\r
      <input\r
        type="search"\r
        aria-label={searchLabel}\r
        placeholder={searchLabel}\r
        value={query}\r
        onChange={(event) => setQuery(event.target.value)}\r
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"\r
      />\r
      <fieldset className="max-h-32 overflow-y-auto">\r
        <legend className="sr-only">받는 사람</legend>\r
        {shown.map((contact) => (\r
          <label\r
            key={contact.id}\r
            className="flex items-center gap-2 rounded-lg px-1 py-1.5 text-sm hover:bg-slate-50"\r
          >\r
            <input\r
              type="checkbox"\r
              checked={picked.includes(contact.id)}\r
              onChange={() =>\r
                setPicked((current) =>\r
                  current.includes(contact.id)\r
                    ? current.filter((item) => item !== contact.id)\r
                    : [...current, contact.id],\r
                )\r
              }\r
              className="size-4 accent-blue-600"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="grid size-6 place-items-center rounded-full bg-slate-200 text-xs"\r
            >\r
              {contact.name[0]}\r
            </span>\r
            {contact.name}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <input\r
        aria-label={noteLabel}\r
        placeholder={noteLabel}\r
        value={note}\r
        onChange={(event) => setNote(event.target.value)}\r
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"\r
      />\r
      <div className="flex justify-end gap-2">\r
        <button\r
          type="button"\r
          onClick={onClose}\r
          className="rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"\r
        >\r
          {closeLabel}\r
        </button>\r
        <button\r
          type="button"\r
          disabled={!picked.length}\r
          onClick={() => onSend(picked, note)}\r
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white disabled:bg-slate-300"\r
        >\r
          {sendLabel(picked.length)}\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};