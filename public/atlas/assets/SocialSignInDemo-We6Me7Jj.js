var e=`import { useState } from "react";\r
import { SocialSignIn } from "@/shared/ui/patterns/social-sign-in/SocialSignIn";\r
\r
const PROVIDERS = [\r
  {\r
    id: "google",\r
    label: "Google로 계속하기",\r
    mark: <b>G</b>,\r
    className: "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50",\r
  },\r
  { id: "apple", label: "Apple로 계속하기", mark: <b>A</b>, className: "bg-black text-white" },\r
  {\r
    id: "email",\r
    label: "이메일로 계속하기",\r
    mark: <b>@</b>,\r
    className: "bg-slate-100 text-slate-900 hover:bg-slate-200",\r
  },\r
];\r
\r
export function SocialSignInDemo() {\r
  const [pending, setPending] = useState<string | null>(null);\r
  const [done, setDone] = useState(false);\r
\r
  function select(id: string) {\r
    setPending(id);\r
    window.setTimeout(() => {\r
      setPending(null);\r
      setDone(true);\r
    }, 1000);\r
  }\r
\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-5">\r
      {done ? (\r
        <div role="status" className="grid justify-items-center gap-3 py-8 text-center">\r
          <p className="text-base font-bold text-slate-900">가입을 마쳤어요</p>\r
          <button\r
            type="button"\r
            onClick={() => setDone(false)}\r
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
          >\r
            처음으로\r
          </button>\r
        </div>\r
      ) : (\r
        <>\r
          <h3 className="mb-4 text-center text-lg font-bold text-slate-900">3초 만에 시작하기</h3>\r
          <SocialSignIn\r
            providers={PROVIDERS}\r
            pending={pending}\r
            onSelect={select}\r
            pendingLabel="연결하는 중"\r
            notice="계속하면 이용약관에 동의하게 돼요"\r
          />\r
        </>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};