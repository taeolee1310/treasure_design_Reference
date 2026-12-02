var e=`import { useState, type FormEvent } from "react";\r
import { MentionInput } from "@/shared/ui/patterns/mention/MentionInput";\r
\r
const PEOPLE = [\r
  { id: "sky", name: "하늘" },\r
  { id: "hajun", name: "하준" },\r
  { id: "doyun", name: "도윤" },\r
  { id: "seoyeon", name: "서연" },\r
];\r
\r
export function MentionInputDemo() {\r
  const [text, setText] = useState("");\r
  const [posted, setPosted] = useState<string | null>(null);\r
\r
  function submit(event: FormEvent) {\r
    event.preventDefault();\r
    if (!text.trim()) return;\r
    setPosted(text.trim());\r
    setText("");\r
  }\r
\r
  return (\r
    <form\r
      onSubmit={submit}\r
      className="grid w-80 gap-2 rounded-3xl border border-slate-200 bg-white p-5"\r
    >\r
      <MentionInput\r
        label="댓글"\r
        people={PEOPLE}\r
        value={text}\r
        onChange={setText}\r
        placeholder="@로 사람을 불러요"\r
        emptyLabel="찾는 사람이 없어요"\r
      />\r
      <button\r
        type="submit"\r
        className="justify-self-end rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white"\r
      >\r
        등록\r
      </button>\r
      {posted ? (\r
        <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-800">\r
          {posted.split(/(@\\S+)/).map((part, index) =>\r
            part.startsWith("@") ? (\r
              <b key={index} className="text-blue-700">\r
                {part}\r
              </b>\r
            ) : (\r
              part\r
            ),\r
          )}\r
        </p>\r
      ) : null}\r
    </form>\r
  );\r
}\r
`;export{e as default};