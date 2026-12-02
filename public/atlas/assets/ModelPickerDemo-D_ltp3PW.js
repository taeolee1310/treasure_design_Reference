var e=`import { useState } from "react";\r
import { ModelPicker } from "@/shared/ui/patterns/model-picker/ModelPicker";\r
\r
const MODELS = [\r
  { id: "fast", name: "빠른 모델", hint: "짧은 질문에 알맞아요" },\r
  { id: "deep", name: "깊은 모델", hint: "복잡한 질문에 알맞아요" },\r
  { id: "image", name: "이미지 모델", hint: "사진을 보고 답해요" },\r
];\r
\r
export function ModelPickerDemo() {\r
  const [model, setModel] = useState("fast");\r
  const current = MODELS.find((item) => item.id === model)!;\r
  return (\r
    <section className="h-60 w-80 rounded-3xl border border-slate-200 bg-slate-50 p-3">\r
      <header className="flex items-center justify-between rounded-xl bg-white px-2 py-1 shadow-sm">\r
        <ModelPicker label="모델" models={MODELS} value={model} onChange={setModel} />\r
        <span className="text-xs text-slate-500">새 대화</span>\r
      </header>\r
      <p role="status" className="mt-4 text-center text-sm text-slate-600">\r
        {current.name}로 답해요\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};