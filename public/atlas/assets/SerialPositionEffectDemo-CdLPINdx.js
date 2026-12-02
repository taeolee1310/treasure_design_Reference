var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
const TABS = ["홈", "검색", "만들기", "릴스", "프로필"] as const;\r
\r
function InstagramTabExample() {\r
  const [selected, setSelected] = useState<(typeof TABS)[number]>("홈");\r
  const isAnchor = selected === "홈" || selected === "프로필";\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">인스타그램</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">\r
            <p className="font-semibold text-slate-900">{selected}</p>\r
            <p className="mt-1 text-[11px] text-slate-500">\r
              {selected === "홈"\r
                ? "맨 앞(초두 위치)에 고정된 기본 피드"\r
                : selected === "프로필"\r
                  ? "맨 끝(최신 위치)에 고정된 내 공간"\r
                  : "가운데 탐색·제작 기능"}\r
            </p>\r
          </div>\r
          <div className="grid grid-cols-5 gap-1 rounded-lg border border-slate-200 bg-white p-1 text-center text-[11px]">\r
            {TABS.map((tab) => (\r
              <button\r
                key={tab}\r
                type="button"\r
                aria-pressed={selected === tab}\r
                onClick={() => setSelected(tab)}\r
                className={\`cursor-pointer rounded py-1 font-medium \${\r
                  selected === tab\r
                    ? "bg-slate-900 font-semibold text-white"\r
                    : tab === "홈" || tab === "프로필"\r
                      ? "bg-blue-50 text-blue-800"\r
                      : "text-slate-600"\r
                }\`}\r
              >\r
                {tab}\r
              </button>\r
            ))}\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {isAnchor\r
          ? "양 끝(홈·프로필)에 핵심 목적지를 두면 보지 않고도 위치를 쉽게 기억해요"\r
          : "가운데 탭은 양 끝보다 기억 회상률이 낮아 보조 탐색 기능을 배치해요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function SerialPositionEffectDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="serial-position-effect"\r
      serviceLabel="인스타그램 예시"\r
      serviceDemo={<InstagramTabExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "핵심 메뉴가 가운데",\r
            note: "자주 쓰는 홈·내 정보가 중간에 묻혀 시선과 기억에 덜 남아요",\r
            content: (\r
              <DiffMark label="중요 항목이 가운데 위치">\r
                <div className="grid grid-cols-5 gap-1 rounded-lg border border-slate-200 bg-white p-1.5 text-center text-[11px]">\r
                  <span className="py-1 text-slate-500">소식</span>\r
                  <span className="py-1 text-slate-500">탐색</span>\r
                  <span className="rounded bg-slate-100 py-1 font-semibold text-slate-800">홈</span>\r
                  <span className="py-1 text-slate-500">저장</span>\r
                  <span className="py-1 text-slate-500">설정</span>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "처음과 끝에 핵심 배치",\r
            note: "가장 먼저 보는 맨 앞과 마지막에 핵심 메뉴를 두면 찾기 쉬워요",\r
            content: (\r
              <DiffMark label="초두(홈)·최신(내 정보) 위치 활용">\r
                <div className="grid grid-cols-5 gap-1 rounded-lg border border-blue-200 bg-white p-1.5 text-center text-[11px]">\r
                  <span className="rounded bg-blue-600 py-1 font-semibold text-white">홈</span>\r
                  <span className="py-1 text-slate-500">탐색</span>\r
                  <span className="py-1 text-slate-500">소식</span>\r
                  <span className="py-1 text-slate-500">저장</span>\r
                  <span className="rounded bg-blue-50 py-1 font-semibold text-blue-800">\r
                    내 정보\r
                  </span>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};