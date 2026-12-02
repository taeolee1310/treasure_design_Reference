var e=`import { useEffect, useState } from "react";\r
\r
import { PasskeySignIn, type PasskeyStatus } from "@/shared/ui/patterns/passkey-login/PasskeyLogin";\r
\r
export function PasskeyLoginDemo() {\r
  const [status, setStatus] = useState<PasskeyStatus>("idle");\r
  const [fallbackNote, setFallbackNote] = useState(false);\r
\r
  useEffect(() => {\r
    if (status !== "verifying") return;\r
    const timer = window.setTimeout(() => setStatus("authenticated"), 700);\r
    return () => window.clearTimeout(timer);\r
  }, [status]);\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-2">\r
      <PasskeySignIn\r
        accountHint="sky@example.com"\r
        status={status}\r
        onAuthenticate={() => {\r
          setFallbackNote(false);\r
          setStatus("verifying");\r
        }}\r
        onFallback={() => {\r
          setStatus("idle");\r
          setFallbackNote(true);\r
        }}\r
        onReset={() => setStatus("idle")}\r
      />\r
      {fallbackNote ? (\r
        <p role="status" className="text-xs text-slate-600">\r
          비밀번호 입력 화면으로 전환했어요.\r
        </p>\r
      ) : (\r
        <p className="sr-only">패스키로 로그인하면 생체 인증 확인 후 로그인돼요.</p>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};