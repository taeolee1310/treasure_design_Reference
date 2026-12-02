var e=`import { useId, useState, type KeyboardEvent } from "react";\r
\r
export interface InviteDialogProps {\r
  readonly title: string;\r
  readonly onInvite: (emails: readonly string[]) => void;\r
  readonly onClose: () => void;\r
  readonly placeholder?: string;\r
  readonly inviteLabel?: (count: number) => string;\r
  readonly closeLabel?: string;\r
  readonly emailLabel?: string;\r
  readonly invalidLabel?: string;\r
}\r
\r
const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\r
\r
/**\r
 * Invite form that turns each address into a removable chip on Enter, comma or\r
 * space. Invalid addresses stay in the field with an error instead of becoming chips,\r
 * and the send button says how many people it will invite.\r
 */\r
export function InviteDialog({\r
  title,\r
  onInvite,\r
  onClose,\r
  placeholder = "name@example.com",\r
  inviteLabel = (count) => \`\${count}명 초대하기\`,\r
  closeLabel = "닫기",\r
  emailLabel = "이메일",\r
  invalidLabel = "이메일 주소 형식을 확인해 주세요",\r
}: InviteDialogProps) {\r
  const id = useId();\r
  const [emails, setEmails] = useState<readonly string[]>([]);\r
  const [draft, setDraft] = useState("");\r
  const [error, setError] = useState("");\r
\r
  function commit() {\r
    const value = draft.trim().replace(/,$/, "");\r
    if (!value) return;\r
    if (!EMAIL.test(value)) {\r
      setError(invalidLabel);\r
      return;\r
    }\r
    if (!emails.includes(value)) setEmails([...emails, value]);\r
    setDraft("");\r
    setError("");\r
  }\r
\r
  function handleKey(event: KeyboardEvent<HTMLInputElement>) {\r
    if (event.key === "Enter" || event.key === "," || event.key === " ") {\r
      event.preventDefault();\r
      commit();\r
    } else if (event.key === "Backspace" && !draft && emails.length) {\r
      setEmails(emails.slice(0, -1));\r
    }\r
  }\r
\r
  return (\r
    <section\r
      role="dialog"\r
      aria-labelledby={id}\r
      className="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-200"\r
    >\r
      <h2 id={id} className="text-base font-bold text-slate-900">\r
        {title}\r
      </h2>\r
      <label htmlFor={\`\${id}-input\`} className="mt-3 block text-xs text-slate-600">\r
        {emailLabel}\r
      </label>\r
      <div className="mt-1 flex flex-wrap gap-1 rounded-lg border border-slate-300 p-1.5 focus-within:ring-2 focus-within:ring-blue-600">\r
        {emails.map((email) => (\r
          <span\r
            key={email}\r
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 py-0.5 pr-1 pl-2 text-xs text-slate-800"\r
          >\r
            {email}\r
            <button\r
              type="button"\r
              aria-label={\`\${email} 빼기\`}\r
              onClick={() => setEmails(emails.filter((item) => item !== email))}\r
              className="grid size-4 place-items-center rounded-full hover:bg-slate-200"\r
            >\r
              <span aria-hidden="true">×</span>\r
            </button>\r
          </span>\r
        ))}\r
        <input\r
          id={\`\${id}-input\`}\r
          value={draft}\r
          placeholder={emails.length ? "" : placeholder}\r
          aria-invalid={Boolean(error)}\r
          aria-describedby={\`\${id}-error\`}\r
          onChange={(event) => setDraft(event.target.value)}\r
          onKeyDown={handleKey}\r
          onBlur={commit}\r
          className="min-w-24 flex-1 px-1 text-sm outline-none"\r
        />\r
      </div>\r
      <p id={\`\${id}-error\`} className="mt-1 h-4 text-xs text-rose-600">\r
        {error}\r
      </p>\r
      <div className="mt-2 flex justify-end gap-2">\r
        <button\r
          type="button"\r
          onClick={onClose}\r
          className="rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"\r
        >\r
          {closeLabel}\r
        </button>\r
        <button\r
          type="button"\r
          disabled={!emails.length}\r
          onClick={() => onInvite(emails)}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white disabled:bg-slate-300"\r
        >\r
          {inviteLabel(emails.length)}\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};