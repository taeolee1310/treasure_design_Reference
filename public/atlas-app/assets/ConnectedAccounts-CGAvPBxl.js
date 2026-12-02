var e=`import { useId } from "react";\r
\r
export interface ConnectedAccount {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly connected: boolean;\r
  /** e.g. the email shown by the provider. */\r
  readonly detail?: string;\r
}\r
\r
export interface ConnectedAccountsProps {\r
  readonly accounts: readonly ConnectedAccount[];\r
  /** Whether a password is set; without one the last connection is the only way in. */\r
  readonly hasPassword: boolean;\r
  readonly onChange: (id: string, connected: boolean) => void;\r
  readonly labels?: {\r
    readonly title: string;\r
    readonly connect: (name: string) => string;\r
    readonly disconnect: (name: string) => string;\r
    readonly connectShort: string;\r
    readonly disconnectShort: string;\r
    readonly lastOne: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  title: "연결된 계정",\r
  connect: (name: string) => \`\${name} 연결\`,\r
  disconnect: (name: string) => \`\${name} 연결 해제\`,\r
  connectShort: "연결",\r
  disconnectShort: "해제",\r
  lastOne: "로그인할 방법이 하나만 남아 해제할 수 없어요. 비밀번호를 먼저 만들어 주세요",\r
};\r
\r
/**\r
 * Sign-in providers linked to the account, each with connect or disconnect. The last\r
 * way to sign in cannot be removed, and the reason is written next to it.\r
 */\r
export function ConnectedAccounts({\r
  accounts,\r
  hasPassword,\r
  onChange,\r
  labels = DEFAULT_LABELS,\r
}: ConnectedAccountsProps) {\r
  const id = useId();\r
  const connected = accounts.filter((account) => account.connected).length;\r
  const locked = !hasPassword && connected === 1;\r
  return (\r
    <section className="grid gap-2 text-sm">\r
      <h3 className="font-semibold text-slate-900">{labels.title}</h3>\r
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">\r
        {accounts.map((account) => {\r
          const lastOne = locked && account.connected;\r
          return (\r
            <li key={account.id} className="flex items-center gap-3 px-3 py-2.5">\r
              <span className="flex-1">\r
                <span className="block text-slate-900">{account.name}</span>\r
                {account.connected && account.detail ? (\r
                  <span className="text-xs text-slate-500">{account.detail}</span>\r
                ) : null}\r
              </span>\r
              <button\r
                type="button"\r
                aria-label={\r
                  account.connected ? labels.disconnect(account.name) : labels.connect(account.name)\r
                }\r
                aria-describedby={lastOne ? \`\${id}-last\` : undefined}\r
                disabled={lastOne}\r
                onClick={() => onChange(account.id, !account.connected)}\r
                className={\`rounded-lg px-3 py-1 text-xs font-medium disabled:opacity-40 \${account.connected ? "border border-slate-300 text-slate-700" : "bg-slate-900 text-white"}\`}\r
              >\r
                {account.connected ? labels.disconnectShort : labels.connectShort}\r
              </button>\r
            </li>\r
          );\r
        })}\r
      </ul>\r
      {locked ? (\r
        <p id={\`\${id}-last\`} className="text-xs text-slate-500">\r
          {labels.lastOne}\r
        </p>\r
      ) : null}\r
    </section>\r
  );\r
}\r
`;export{e as default};