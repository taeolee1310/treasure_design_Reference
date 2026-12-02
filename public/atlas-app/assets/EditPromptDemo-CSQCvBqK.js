var e=`import { useState } from "react";\r
import { EditPrompt } from "@/shared/ui/patterns/edit-prompt/EditPrompt";\r
\r
const LABELS = { edit: "수정", cancel: "취소", send: "보내기", field: "질문 수정" };\r
\r
export function EditPromptDemo() {\r
  const [question, setQuestion] = useState("주말 브런치 추천해 줘");\r
  const [answer, setAnswer] = useState("서울숲 근처 세 곳을 골라 봤어요.");\r
  const [edited, setEdited] = useState(false);\r
\r
  return (\r
    <section className="flex w-80 flex-col gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-4">\r
      <EditPrompt\r
        key={question}\r
        text={question}\r
        labels={LABELS}\r
        onSubmit={(text) => {\r
          setQuestion(text);\r
          setAnswer("아이와 가기 좋은 곳으로 다시 골랐어요.");\r
          setEdited(true);\r
        }}\r
      />\r
      <p role="status" className="text-center text-[11px] text-slate-500">\r
        {edited ? "이 질문부터 새로 답했어요" : ""}\r
      </p>\r
      <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm shadow-sm">\r
        {answer}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};