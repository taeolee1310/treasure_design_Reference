var e=`export interface DormantAccountProps {\r
  /** The sign-in shown so the person knows which account this is. */\r
  readonly account: string;\r
  /** When it became dormant, already formatted. */\r
  readonly since: string;\r
  /** What was kept while dormant, one line each. */\r
  readonly kept: readonly string[];\r
  readonly onReactivate: () => void;\r
  readonly labels?: {\r
    readonly title: string;\r
    readonly body: (since: string) => string;\r
    readonly keptTitle: string;\r
    readonly reactivate: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  title: "휴면 계정이에요",\r
  body: (since: string) => \`1년 동안 로그인하지 않아 \${since}에 휴면 계정으로 바꿨어요\`,\r
  keptTitle: "따로 보관해 둔 정보",\r
  reactivate: "휴면 풀고 이어서 쓰기",\r
};\r
\r
/**\r
 * Shown on sign-in to an account put to sleep for inactivity: which account, since when,\r
 * what was kept, and one step back in.\r
 */\r
export function DormantAccount({\r
  account,\r
  since,\r
  kept,\r
  onReactivate,\r
  labels = DEFAULT_LABELS,\r
}: DormantAccountProps) {\r
  return (\r
    <section className="grid gap-3 text-sm">\r
      <h3 className="font-semibold text-slate-900">{labels.title}</h3>\r
      <p className="rounded-lg bg-slate-100 px-3 py-2 font-medium text-slate-800">{account}</p>\r
      <p className="text-slate-600">{labels.body(since)}</p>\r
      <div className="grid gap-1">\r
        <h4 className="text-xs text-slate-500">{labels.keptTitle}</h4>\r
        <ul className="grid gap-1">\r
          {kept.map((line) => (\r
            <li key={line} className="flex gap-2 text-slate-700">\r
              <span aria-hidden="true" className="text-emerald-600">\r
                ✓\r
              </span>\r
              {line}\r
            </li>\r
          ))}\r
        </ul>\r
      </div>\r
      <button\r
        type="button"\r
        onClick={onReactivate}\r
        className="rounded-lg bg-slate-900 px-3 py-2 font-medium text-white"\r
      >\r
        {labels.reactivate}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};