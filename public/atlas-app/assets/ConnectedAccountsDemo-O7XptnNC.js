var e=`import { useState } from "react";\r
import { ConnectedAccounts } from "@/shared/ui/patterns/connected-accounts/ConnectedAccounts";\r
\r
const ACCOUNTS = [\r
  { id: "kakao", name: "카카오", connected: true, detail: "haneul@kakao.com" },\r
  { id: "naver", name: "네이버", connected: false },\r
  { id: "google", name: "구글", connected: false, detail: "haneul@gmail.com" },\r
  { id: "apple", name: "애플", connected: false },\r
];\r
\r
export function ConnectedAccountsDemo() {\r
  const [accounts, setAccounts] = useState(ACCOUNTS);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <ConnectedAccounts\r
        accounts={accounts}\r
        hasPassword={false}\r
        onChange={(id, connected) =>\r
          setAccounts((current) =>\r
            current.map((account) => (account.id === id ? { ...account, connected } : account)),\r
          )\r
        }\r
        labels={{\r
          title: "연결된 계정",\r
          connect: (name) => \`\${name} 연결\`,\r
          disconnect: (name) => \`\${name} 연결 해제\`,\r
          connectShort: "연결",\r
          disconnectShort: "해제",\r
          lastOne: "로그인할 방법이 하나만 남아 해제할 수 없어요. 비밀번호를 먼저 만들어 주세요",\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};