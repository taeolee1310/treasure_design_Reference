var e=`import { useState } from "react";\r
import { TwoFactorAuth } from "@/shared/ui/patterns/two-factor-auth/TwoFactorAuth";\r
\r
export function TwoFactorAuthDemo() {\r
  const [passed, setPassed] = useState(false);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      {passed ? (\r
        <p role="status" className="text-sm font-medium text-emerald-700">\r
          인증됐어요. 로그인할게요\r
        </p>\r
      ) : (\r
        <TwoFactorAuth\r
          placeholders={{ code: "123456", backup: "AB12CD34" }}\r
          onVerify={(code, kind) => {\r
            const ok = kind === "code" ? code === "123456" : code.toUpperCase() === "AB12CD34";\r
            if (ok) setPassed(true);\r
            return ok;\r
          }}\r
          labels={{\r
            title: "2단계 인증",\r
            codeHint: "휴대폰으로 받은 6자리 코드를 입력해 주세요.",\r
            backupHint: "저장해 둔 8자리 백업 코드를 입력해 주세요.",\r
            code: "인증 코드",\r
            backup: "백업 코드",\r
            remember: "이 기기에서 30일 동안 묻지 않기",\r
            submit: "확인",\r
            wrong: (left) => \`코드가 맞지 않아요. \${left}번 더 시도할 수 있어요\`,\r
            locked: "시도 횟수를 모두 썼어요. 잠시 뒤 다시 시도해 주세요",\r
            useBackup: "휴대폰을 쓸 수 없나요? 백업 코드로 인증",\r
            useCode: "휴대폰 코드로 인증",\r
          }}\r
        />\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};