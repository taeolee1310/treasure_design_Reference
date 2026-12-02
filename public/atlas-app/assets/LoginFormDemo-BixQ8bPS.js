var e=`import { useState } from "react";\r
import { LoginForm } from "@/shared/ui/patterns/login-form/LoginForm";\r
\r
export function LoginFormDemo() {\r
  const [message, setMessage] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">로그인</h3>\r
      <LoginForm\r
        emailPlaceholder="haneul@example.com"\r
        passwordPlaceholder="linen2024"\r
        labels={{\r
          email: "이메일",\r
          password: "비밀번호",\r
          show: "보기",\r
          remember: "로그인 상태 유지",\r
          submit: "로그인",\r
          forgot: "비밀번호를 잊었나요?",\r
        }}\r
        onSubmit={(email, password) => {\r
          if (email === "haneul@example.com" && password === "linen2024") {\r
            setMessage("김하늘님, 다시 오신 걸 환영해요");\r
            return null;\r
          }\r
          setMessage("");\r
          return "이메일 또는 비밀번호가 맞지 않아요";\r
        }}\r
        onForgot={() => setMessage("비밀번호 재설정 화면으로 이동해요")}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-emerald-700">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};