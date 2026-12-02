var e=`import { useState } from "react";\r
\r
import { AutoTextarea } from "@/shared/ui/patterns/textarea/AutoTextarea";\r
\r
export function TextareaDemo() {\r
  const [review, setReview] = useState("배송이 빨랐어요.\\n포장도 꼼꼼했어요.\\n다음에도 살게요.");\r
\r
  return (\r
    <div className="w-full max-w-xs">\r
      <AutoTextarea\r
        label="후기"\r
        placeholder="어떤 점이 좋았나요?"\r
        maxLength={100}\r
        minRows={1}\r
        value={review}\r
        onChange={setReview}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};