var e=`import { useEffect, useState } from "react";\r
import { SessionTimeout } from "@/shared/ui/patterns/session-timeout/SessionTimeout";\r
\r
const START = 60;\r
\r
export function SessionTimeoutDemo() {\r
  const [remaining, setRemaining] = useState(START);\r
  const [message, setMessage] = useState("");\r
\r
  useEffect(() => {\r
    if (remaining <= 0) return;\r
    const timer = window.setTimeout(() => setRemaining((value) => value - 1), 1000);\r
    return () => window.clearTimeout(timer);\r
  }, [remaining]);\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-5">\r
      <SessionTimeout\r
        remaining={remaining}\r
        onExtend={() => {\r
          setRemaining(START);\r
          setMessage("로그인을 30분 더 유지해요");\r
        }}\r
        onSignOut={() => {\r
          setRemaining(0);\r
          setMessage("");\r
        }}\r
        onSignIn={() => {\r
          setRemaining(START);\r
          setMessage("다시 로그인했어요. 쓰던 내용을 불러왔어요");\r
        }}\r
        labels={{\r
          title: "곧 자동으로 로그아웃돼요",\r
          body: (time) => \`\${time} 뒤 로그아웃돼요. 계속 쓰려면 아래 버튼을 눌러 주세요\`,\r
          extend: "계속 이용하기",\r
          signOut: "지금 로그아웃",\r
          expiredTitle: "오래 쉬어 로그아웃했어요",\r
          expiredBody: "쓰던 내용은 저장해 두었어요. 다시 로그인하면 이어서 쓸 수 있어요",\r
          signIn: "다시 로그인",\r
        }}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};