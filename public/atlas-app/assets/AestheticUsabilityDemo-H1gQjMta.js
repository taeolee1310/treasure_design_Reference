var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function CanvaExample() {\r
  const [polished, setPolished] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">캔바</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          {polished ? (\r
            <div className="rounded-lg bg-white p-2.5 shadow-xs">\r
              <p className="text-[10px] font-semibold tracking-wide text-violet-700">WORKSHOP</p>\r
              <p className="mt-0.5 text-sm font-bold text-slate-900">디자인 시스템 세미나</p>\r
              <p className="mt-1 text-[11px] text-slate-500">12월 5일 오후 2시 · 온라인</p>\r
            </div>\r
          ) : (\r
            <div className="border border-slate-400 bg-white p-1 text-slate-900">\r
              <span className="text-xs">WORKSHOP </span>\r
              <span className="text-xs">디자인 시스템 세미나 </span>\r
              <span className="text-xs">12월 5일 오후 2시 온라인</span>\r
            </div>\r
          )}\r
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!polished}\r
              onClick={() => setPolished(false)}\r
              className={\`cursor-pointer rounded-md border py-1 font-medium \${\r
                !polished\r
                  ? "border-slate-900 bg-slate-900 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              정돈 전\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={polished}\r
              onClick={() => setPolished(true)}\r
              className={\`cursor-pointer rounded-md border py-1 font-medium \${\r
                polished\r
                  ? "border-violet-600 bg-violet-600 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              여백·위계 정돈\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {polished\r
          ? "같은 글과 정보라도 여백과 크기 위계를 맞추면 훨씬 쓰기 쉬워 보여요"\r
          : "여백과 위계가 없으면 같은 내용도 복잡하고 다루기 어려워 보여요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function AestheticUsabilityDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="aesthetic-usability-effect"\r
      serviceLabel="캔바 예시"\r
      serviceDemo={<CanvaExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "정렬·여백 없음",\r
            note: "기능은 같아도 시각적 정돈이 없으면 복잡하게 느껴져요",\r
            content: (\r
              <DiffMark label="균일하지 않은 밀집 배치">\r
                <p className="text-xs leading-tight text-slate-700">\r
                  이름/이메일/저장버튼이 간격 없이 한 줄에 붙어 있음\r
                </p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "여백·위계 정돈",\r
            note: "간격과 글자 위계를 맞추면 같은 기능도 신뢰감 있고 쉬워 보여요",\r
            content: (\r
              <DiffMark label="일관된 간격·크기 위계">\r
                <p className="text-sm font-bold text-slate-900">프로필 저장</p>\r
                <p className="mt-1 text-xs text-slate-500">항목별 간격과 버튼 강조를 정돈</p>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};