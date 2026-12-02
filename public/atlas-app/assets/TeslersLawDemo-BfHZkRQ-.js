var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function UberExample() {\r
  const [autoDetect, setAutoDetect] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">우버</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          {autoDetect ? (\r
            <div className="space-y-1.5">\r
              <p className="text-[11px] text-emerald-700">현재 위치 자동 감지 · 강남역 2번 출구</p>\r
              <div className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900">\r
                어디로 갈까요? (목적지만 입력)\r
              </div>\r
            </div>\r
          ) : (\r
            <div className="space-y-1 text-[11px] text-slate-600">\r
              <p className="rounded border border-slate-300 bg-white px-2 py-1">\r
                출발 시·구·동 입력\r
              </p>\r
              <p className="rounded border border-slate-300 bg-white px-2 py-1">\r
                출발 상세 위치 입력\r
              </p>\r
              <p className="rounded border border-slate-300 bg-white px-2 py-1">목적지 주소 입력</p>\r
            </div>\r
          )}\r
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!autoDetect}\r
              onClick={() => setAutoDetect(false)}\r
              className={\`cursor-pointer rounded-md border py-1 font-medium \${\r
                !autoDetect\r
                  ? "border-slate-900 bg-slate-900 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              직접 입력 (3칸)\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={autoDetect}\r
              onClick={() => setAutoDetect(true)}\r
              className={\`cursor-pointer rounded-md border py-1 font-medium \${\r
                autoDetect\r
                  ? "border-slate-900 bg-slate-900 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              자동 감지 (1칸)\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {autoDetect\r
          ? "출발지 파악의 복잡성을 시스템이 대신 처리해 목적지 한 칸만 입력해요"\r
          : "출발지와 상세 위치를 사용자가 전부 입력하면 호출까지 단계가 길어져요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function TeslersLawDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="teslers-law"\r
      serviceLabel="우버 예시"\r
      serviceDemo={<UberExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "사용자가 직접 처리",\r
            note: "시·도, 우편번호, 도로명을 모두 따로 입력해야 해요",\r
            content: (\r
              <DiffMark label="복잡성을 사용자에게 전가">\r
                <p className="text-xs text-slate-700">우편번호 · 시/도 · 구/군 · 도로명 4칸 입력</p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "시스템이 복잡성 흡수",\r
            note: "도로명 하나만 찾으면 나머지는 시스템이 자동으로 채워요",\r
            content: (\r
              <DiffMark label="자동 완성으로 입력 축소">\r
                <p className="text-xs font-medium text-slate-800">\r
                  주소 검색 1칸 → 우편번호·행정구역 자동 채움\r
                </p>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};