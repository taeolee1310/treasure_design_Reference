var e=`import { useState } from "react";\r
\r
const QUESTIONS = {\r
  leading: {\r
    label: "유도 질문",\r
    question: "장바구니 버튼, 찾기 쉬우셨죠?",\r
    answer: "네, 괜찮았어요.",\r
    note: "답을 정해 둔 질문에는 맞춰 주는 답이 와요",\r
  },\r
  open: {\r
    label: "열린 질문",\r
    question: "지난번 장을 볼 때 어떻게 하셨는지 처음부터 말씀해 주세요.",\r
    answer: "앱에서 담다가 배송비를 못 찾아서 마트 웹사이트로 다시 갔어요.",\r
    note: "지난 행동을 물으면 이유와 막힌 곳이 나와요",\r
  },\r
};\r
\r
export function UserInterviewDemo() {\r
  const [kind, setKind] = useState<keyof typeof QUESTIONS>("leading");\r
  const current = QUESTIONS[kind];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">질문 방식</legend>\r
        {(Object.keys(QUESTIONS) as (keyof typeof QUESTIONS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="interview-question"\r
              className="sr-only"\r
              checked={kind === id}\r
              onChange={() => setKind(id)}\r
            />\r
            {QUESTIONS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid gap-2 text-sm">\r
        <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-100 px-3 py-2 text-slate-800">\r
          <span className="block text-xs text-slate-500">진행자</span>\r
          {current.question}\r
        </p>\r
        <p className="max-w-[85%] justify-self-end rounded-2xl rounded-tr-sm bg-blue-50 px-3 py-2 text-slate-800">\r
          <span className="block text-xs text-slate-500">참가자</span>\r
          {current.answer}\r
        </p>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {current.note}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};