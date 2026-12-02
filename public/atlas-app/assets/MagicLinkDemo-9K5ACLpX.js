var e=`import { useState } from "react";\r
\r
import { MagicLinkForm } from "@/shared/ui/patterns/magic-link/MagicLink";\r
\r
export function MagicLinkDemo() {\r
  const [email, setEmail] = useState("sky@example.com");\r
  const [sent, setSent] = useState(false);\r
  const [error, setError] = useState<string | undefined>(undefined);\r
\r
  const handleSubmit = () => {\r
    if (!email.includes("@")) {\r
      setError("올바른 이메일 주소를 입력해 주세요.");\r
      return;\r
    }\r
    setError(undefined);\r
    setSent(true);\r
  };\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-1">\r
      <MagicLinkForm\r
        email={email}\r
        onEmailChange={(value) => {\r
          setEmail(value);\r
          if (error) setError(undefined);\r
        }}\r
        sent={sent}\r
        error={error}\r
        onSubmit={handleSubmit}\r
        onChangeEmail={() => setSent(false)}\r
      />\r
      <p className="sr-only">로그인 링크 받기를 누르면 메일함을 확인해 주세요 안내로 바뀌어요.</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};