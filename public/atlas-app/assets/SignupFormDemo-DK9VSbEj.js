var e=`import { useState } from "react";\r
import { SignupForm } from "@/shared/ui/patterns/signup-form/SignupForm";\r
\r
export function SignupFormDemo() {\r
  const [done, setDone] = useState(false);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">회원가입</h3>\r
      <SignupForm\r
        rules={[\r
          { label: "8자 이상", test: (value) => value.length >= 8 },\r
          { label: "숫자 포함", test: (value) => /\\d/.test(value) },\r
        ]}\r
        isEmailTaken={(email) => email === "haneul@example.com"}\r
        onSubmit={() => setDone(true)}\r
        labels={{\r
          name: "이름",\r
          email: "이메일",\r
          password: "비밀번호",\r
          taken: "이미 가입된 이메일이에요",\r
          met: "충족",\r
          unmet: "미충족",\r
          submit: "가입하기",\r
          fix: "표시된 항목을 고쳐 주세요",\r
        }}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-emerald-700">\r
        {done ? "가입을 마쳤어요. 인증 메일을 확인해 주세요" : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};