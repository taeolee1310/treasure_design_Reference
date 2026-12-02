var e=`import { useState } from "react";\r
\r
const SCALE = ["전혀 아니다", "아니다", "보통", "그렇다", "매우 그렇다"];\r
const TONES = ["bg-rose-500", "bg-rose-300", "bg-slate-300", "bg-blue-300", "bg-blue-600"];\r
\r
const VERSIONS = {\r
  joined: {\r
    label: "한 문항",\r
    questions: [{ text: "배송이 빠르고 포장이 꼼꼼했나요?", shares: [8, 14, 40, 26, 12] }],\r
    note: "빠름과 꼼꼼함이 섞여 무엇이 문제인지 알 수 없어요",\r
  },\r
  split: {\r
    label: "나눈 문항",\r
    questions: [\r
      { text: "배송이 빨랐나요?", shares: [3, 6, 15, 44, 32] },\r
      { text: "포장이 꼼꼼했나요?", shares: [18, 30, 28, 16, 8] },\r
    ],\r
    note: "나눠 물으니 포장에 불만이 몰려 있어요",\r
  },\r
};\r
\r
export function SurveyDemo() {\r
  const [version, setVersion] = useState<keyof typeof VERSIONS>("joined");\r
  const current = VERSIONS[version];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">문항</legend>\r
        {(Object.keys(VERSIONS) as (keyof typeof VERSIONS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="survey-version"\r
              className="sr-only"\r
              checked={version === id}\r
              onChange={() => setVersion(id)}\r
            />\r
            {VERSIONS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <p className="text-xs text-slate-500">응답 320명</p>\r
      {current.questions.map((question) => (\r
        <figure key={question.text} className="grid gap-1.5">\r
          <figcaption className="text-sm text-slate-800">{question.text}</figcaption>\r
          <div aria-hidden="true" className="flex h-3 gap-[2px]">\r
            {question.shares.map((share, index) => (\r
              <span\r
                key={SCALE[index]}\r
                className={\`first:rounded-l last:rounded-r \${TONES[index]}\`}\r
                style={{ flexGrow: share, flexBasis: 0 }}\r
              />\r
            ))}\r
          </div>\r
          <p className="sr-only">\r
            {question.shares.map((share, index) => \`\${SCALE[index]} \${share}%\`).join(", ")}\r
          </p>\r
          <p\r
            aria-hidden="true"\r
            className="flex justify-between text-xs text-slate-500 tabular-nums"\r
          >\r
            <span>아니다 {(question.shares[0] ?? 0) + (question.shares[1] ?? 0)}%</span>\r
            <span>그렇다 {(question.shares[3] ?? 0) + (question.shares[4] ?? 0)}%</span>\r
          </p>\r
        </figure>\r
      ))}\r
      <p role="status" className="text-xs text-slate-600">\r
        {current.note}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};