var e=`import { useState } from "react";\r
import { ResponseFeedback } from "@/shared/ui/patterns/response-feedback/ResponseFeedback";\r
\r
const ANSWERS = [\r
  "서울숲 근처 세 곳을 골라 봤어요.",\r
  "다시 만든 답변이에요. 예약이 되는 두 곳만 골랐어요.",\r
];\r
const LABELS = {\r
  copy: "복사",\r
  copied: "복사했어요",\r
  good: "좋은 답변",\r
  bad: "아쉬운 답변",\r
  regenerate: "다시 생성",\r
};\r
\r
export function ResponseFeedbackDemo() {\r
  const [index, setIndex] = useState(0);\r
  const [message, setMessage] = useState("");\r
  const answer = ANSWERS[index % ANSWERS.length]!;\r
\r
  return (\r
    <section className="grid w-80 gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-4">\r
      <p className="rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm shadow-sm">{answer}</p>\r
      <ResponseFeedback\r
        key={index}\r
        text={answer}\r
        labels={LABELS}\r
        onRate={(rating) =>\r
          setMessage(\r
            rating === "good"\r
              ? "좋은 답변으로 표시했어요"\r
              : rating === "bad"\r
                ? "아쉬운 답변으로 표시했어요"\r
                : "평가를 취소했어요",\r
          )\r
        }\r
        onRegenerate={() => {\r
          setIndex((value) => value + 1);\r
          setMessage("새 답변을 만들었어요");\r
        }}\r
      />\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};