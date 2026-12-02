var e=`import { useState } from "react";\r
import { StarRating } from "@/shared/ui/patterns/star-rating/StarRating";\r
\r
export function StarRatingDemo() {\r
  const [value, setValue] = useState(0);\r
  const [half, setHalf] = useState(false);\r
  return (\r
    <section className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">린넨 셔츠 어땠나요?</h3>\r
      <StarRating\r
        label="별점"\r
        value={value}\r
        onChange={setValue}\r
        step={half ? 0.5 : 1}\r
        format={(score) => \`\${score}점\`}\r
      />\r
      <label className="flex items-center gap-2 text-xs text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={half}\r
          onChange={(event) => {\r
            setHalf(event.currentTarget.checked);\r
            setValue(0);\r
          }}\r
        />\r
        반 단위로 주기\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};