var e=`import { useState } from "react";\r
\r
import { MaskedInput } from "@/shared/ui/patterns/input-mask/MaskedInput";\r
\r
export function InputMaskDemo() {\r
  const [phone, setPhone] = useState("");\r
  const [card, setCard] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <MaskedInput\r
        label="휴대폰 번호"\r
        mask="000-0000-0000"\r
        placeholder="010-0000-0000"\r
        autoComplete="tel-national"\r
        value={phone}\r
        onChange={setPhone}\r
      />\r
      <MaskedInput\r
        label="카드 번호"\r
        mask="0000 0000 0000 0000"\r
        placeholder="0000 0000 0000 0000"\r
        autoComplete="cc-number"\r
        value={card}\r
        onChange={setCard}\r
      />\r
      <p className="text-xs text-slate-500">저장되는 값: {phone || "-"}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};