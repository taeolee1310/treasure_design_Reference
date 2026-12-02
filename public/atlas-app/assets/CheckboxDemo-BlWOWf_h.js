var e=`import { useState } from "react";\r
import { Checkbox } from "@/shared/ui/patterns/checkbox/Checkbox";\r
\r
const OPTIONS = ["공지사항", "이벤트 소식"];\r
\r
export function CheckboxDemo() {\r
  const [selected, setSelected] = useState<readonly string[]>([]);\r
  const all = selected.length === OPTIONS.length;\r
\r
  return (\r
    <fieldset className="grid w-full max-w-xs gap-3 rounded-xl bg-white p-4">\r
      <legend className="sr-only">수신할 소식</legend>\r
      <Checkbox\r
        label="전체 선택"\r
        checked={all}\r
        mixed={!all && selected.length > 0}\r
        onCheckedChange={(checked) => setSelected(checked ? OPTIONS : [])}\r
      />\r
      <div className="grid gap-3 border-t border-slate-200 pt-3">\r
        {OPTIONS.map((option) => (\r
          <Checkbox\r
            key={option}\r
            label={option}\r
            checked={selected.includes(option)}\r
            onCheckedChange={(checked) =>\r
              setSelected((current) =>\r
                checked ? [...current, option] : current.filter((item) => item !== option),\r
              )\r
            }\r
          />\r
        ))}\r
      </div>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};