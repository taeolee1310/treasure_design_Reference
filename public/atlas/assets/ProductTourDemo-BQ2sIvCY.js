var e=`import { useState } from "react";\r
import { TourStop } from "@/shared/ui/patterns/product-tour/ProductTour";\r
\r
const STOPS = [\r
  { id: "search", label: "검색", title: "검색", body: "이름이나 태그로 찾아요" },\r
  { id: "filter", label: "필터", title: "필터", body: "기간과 상태로 좁혀요" },\r
  { id: "export", label: "내보내기", title: "내보내기", body: "표를 파일로 내려받아요" },\r
];\r
\r
export function ProductTourDemo() {\r
  const [step, setStep] = useState(0);\r
  const [finished, setFinished] = useState(false);\r
\r
  function end() {\r
    setStep(0);\r
    setFinished(true);\r
  }\r
\r
  return (\r
    <div className="relative h-64 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3">\r
      <div className="flex gap-2">\r
        {STOPS.map((stop, index) => (\r
          <TourStop\r
            key={stop.id}\r
            active={step === index + 1}\r
            step={index + 1}\r
            total={STOPS.length}\r
            title={stop.title}\r
            body={stop.body}\r
            align={index === STOPS.length - 1 ? "end" : "start"}\r
            onNext={() => (index + 1 === STOPS.length ? end() : setStep(index + 2))}\r
            onPrev={() => setStep(index)}\r
            onSkip={end}\r
            labels={{ prev: "이전", next: "다음", done: "마치기", skip: "건너뛰기" }}\r
          >\r
            <button\r
              type="button"\r
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700"\r
            >\r
              {stop.label}\r
            </button>\r
          </TourStop>\r
        ))}\r
      </div>\r
      <div className="mt-3 grid gap-1.5">\r
        <span className="h-6 rounded bg-slate-100" />\r
        <span className="h-6 rounded bg-slate-100" />\r
        <span className="h-6 rounded bg-slate-100" />\r
      </div>\r
      <div className="absolute bottom-3 left-3 flex items-center gap-2">\r
        <button\r
          type="button"\r
          onClick={() => setStep(1)}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"\r
        >\r
          둘러보기 시작\r
        </button>\r
        <p role="status" className="text-xs text-slate-600">\r
          {finished && step === 0 ? "둘러보기를 마쳤어요" : ""}\r
        </p>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};