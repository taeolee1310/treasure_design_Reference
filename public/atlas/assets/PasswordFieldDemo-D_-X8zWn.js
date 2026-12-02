var e=`import { useState } from "react";\r
\r
import {\r
  PasswordField,\r
  type PasswordRule,\r
} from "@/shared/ui/patterns/password-field/PasswordField";\r
\r
const RULES: readonly PasswordRule[] = [\r
  { label: "8자 이상", test: (value) => value.length >= 8 },\r
  { label: "숫자 포함", test: (value) => /\\d/.test(value) },\r
  { label: "특수문자 포함", test: (value) => /[^A-Za-z0-9]/.test(value) },\r
];\r
\r
export function PasswordFieldDemo() {\r
  const [password, setPassword] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-xs">\r
      <PasswordField\r
        label="새 비밀번호"\r
        showLabel="비밀번호 보기"\r
        value={password}\r
        onChange={setPassword}\r
        rules={RULES}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};