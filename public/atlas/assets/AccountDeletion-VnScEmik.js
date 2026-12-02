var e=`import { useId, useState } from "react";\r
\r
export interface AccountDeletionLabels {\r
  readonly title: string;\r
  readonly lose: string;\r
  readonly reason: string;\r
  readonly noReason: string;\r
  readonly confirm: (word: string) => string;\r
  readonly submit: string;\r
  readonly done: (days: number) => string;\r
}\r
\r
export interface AccountDeletionProps {\r
  /** What disappears with the account, e.g. "적립금 2,300원". */\r
  readonly losses: readonly string[];\r
  readonly reasons: readonly string[];\r
  /** Word to type before the button works. */\r
  readonly confirmWord: string;\r
  /** Days during which signing in again cancels the deletion. */\r
  readonly graceDays: number;\r
  readonly onDelete: (reason: string) => void;\r
  readonly labels?: AccountDeletionLabels;\r
}\r
\r
const DEFAULT_LABELS: AccountDeletionLabels = {\r
  title: "회원 탈퇴",\r
  lose: "탈퇴하면 함께 사라져요",\r
  reason: "떠나는 이유(선택)",\r
  noReason: "고르지 않음",\r
  confirm: (word) => \`계속하려면 '\${word}'를 입력해 주세요\`,\r
  submit: "탈퇴하기",\r
  done: (days) => \`탈퇴를 접수했어요. \${days}일 안에 다시 로그인하면 취소돼요.\`,\r
};\r
\r
/**\r
 * Leaving for good: lists what is lost, asks for an optional reason, and only enables\r
 * the button after a typed confirmation. The result says how to change one's mind.\r
 */\r
export function AccountDeletion({\r
  losses,\r
  reasons,\r
  confirmWord,\r
  graceDays,\r
  onDelete,\r
  labels = DEFAULT_LABELS,\r
}: AccountDeletionProps) {\r
  const id = useId();\r
  const [reason, setReason] = useState("");\r
  const [typed, setTyped] = useState("");\r
  const [done, setDone] = useState(false);\r
\r
  if (done) {\r
    return (\r
      <p role="status" className="text-sm text-slate-700">\r
        {labels.done(graceDays)}\r
      </p>\r
    );\r
  }\r
\r
  return (\r
    <section aria-labelledby={\`\${id}-title\`} className="grid gap-3 text-sm text-slate-700">\r
      <h2 id={\`\${id}-title\`} className="text-lg font-bold text-slate-900">\r
        {labels.title}\r
      </h2>\r
      <div className="rounded-lg bg-rose-50 p-3">\r
        <p className="font-medium text-rose-900">{labels.lose}</p>\r
        <ul className="mt-1 list-disc pl-5 text-rose-900">\r
          {losses.map((loss) => (\r
            <li key={loss}>{loss}</li>\r
          ))}\r
        </ul>\r
      </div>\r
      <label className="font-medium text-slate-800">\r
        {labels.reason}\r
        <select\r
          value={reason}\r
          onChange={(event) => setReason(event.target.value)}\r
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"\r
        >\r
          <option value="">{labels.noReason}</option>\r
          {reasons.map((item) => (\r
            <option key={item}>{item}</option>\r
          ))}\r
        </select>\r
      </label>\r
      <label className="font-medium text-slate-800">\r
        {labels.confirm(confirmWord)}\r
        <input\r
          value={typed}\r
          onChange={(event) => setTyped(event.target.value)}\r
          autoComplete="off"\r
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"\r
        />\r
      </label>\r
      <button\r
        type="button"\r
        disabled={typed.trim() !== confirmWord}\r
        onClick={() => {\r
          onDelete(reason);\r
          setDone(true);\r
        }}\r
        className="rounded-lg bg-rose-600 py-2 font-semibold text-white disabled:opacity-40"\r
      >\r
        {labels.submit}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};