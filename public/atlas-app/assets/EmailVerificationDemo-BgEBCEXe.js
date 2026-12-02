var e=`import { useState } from "react";\r
import { EmailVerification } from "@/shared/ui/patterns/email-verification/EmailVerification";\r
\r
export function EmailVerificationDemo() {\r
  const [note, setNote] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <EmailVerification\r
        email="haneul@example.com"\r
        cooldown={30}\r
        onResend={() => setNote("")}\r
        onChangeEmail={() => setNote("이메일 입력 화면으로 돌아가요")}\r
        labels={{\r
          title: "메일함을 확인해 주세요",\r
          sent: (email) => \`\${email} 주소로 인증 메일을 보냈어요.\`,\r
          spam: "몇 분이 지나도 없으면 스팸함도 확인해 주세요.",\r
          resend: "메일 다시 보내기",\r
          wait: (seconds) => \`\${seconds}초 뒤에 다시 보낼 수 있어요\`,\r
          resent: "메일을 다시 보냈어요",\r
          change: "이메일 주소 바꾸기",\r
        }}\r
      />\r
      <p className="min-h-4 text-xs text-slate-600">{note}</p>\r
    </section>\r
  );\r
}\r
`;export{e as default};