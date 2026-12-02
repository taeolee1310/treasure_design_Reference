var e=`import { PasswordReset } from "@/shared/ui/patterns/password-reset/PasswordReset";\r
\r
export function PasswordResetDemo() {\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <PasswordReset\r
        placeholder="haneul@example.com"\r
        onRequest={() => undefined}\r
        labels={{\r
          title: "비밀번호 재설정",\r
          intro: "가입한 이메일을 입력하면 재설정 링크를 보내 드려요.",\r
          email: "이메일",\r
          submit: "재설정 링크 받기",\r
          invalid: "이메일 형식을 확인해 주세요",\r
          sentTitle: "메일을 확인해 주세요",\r
          sent: (email) =>\r
            \`\${email} 주소가 가입되어 있다면 재설정 링크를 보냈어요. 링크는 30분 동안 쓸 수 있어요.\`,\r
          again: "다른 이메일로 다시 받기",\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};