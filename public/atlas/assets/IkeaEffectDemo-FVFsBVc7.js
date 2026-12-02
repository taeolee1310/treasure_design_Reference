var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
const ACCENTS = [\r
  { id: "indigo", label: "인디고", className: "bg-indigo-600" },\r
  { id: "emerald", label: "에메랄드", className: "bg-emerald-600" },\r
  { id: "amber", label: "앰버", className: "bg-amber-500" },\r
] as const;\r
\r
function FigmaExample() {\r
  const [accent, setAccent] = useState<(typeof ACCENTS)[number]>(ACCENTS[0]);\r
  const [rounded, setRounded] = useState(false);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">피그마</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <div className="flex items-center justify-between rounded-lg bg-white p-2.5 shadow-xs">\r
            <div>\r
              <p className="text-xs font-bold text-slate-900">내 버튼 컴포넌트</p>\r
              <p className="text-[10px] text-slate-500">\r
                {accent.label} · {rounded ? "둥근 모서리" : "기본 모서리"}\r
              </p>\r
            </div>\r
            <span\r
              className={\`px-2.5 py-1 text-xs font-semibold text-white \${accent.className} \${\r
                rounded ? "rounded-full" : "rounded-md"\r
              }\`}\r
            >\r
              저장\r
            </span>\r
          </div>\r
          <div className="flex items-center justify-between gap-2">\r
            <div className="flex gap-1">\r
              {ACCENTS.map((item) => (\r
                <button\r
                  key={item.id}\r
                  type="button"\r
                  aria-pressed={accent.id === item.id}\r
                  onClick={() => setAccent(item)}\r
                  className={\`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-medium \${\r
                    accent.id === item.id\r
                      ? "border-slate-900 bg-slate-900 text-white"\r
                      : "border-slate-200 bg-white text-slate-700"\r
                  }\`}\r
                >\r
                  {item.label}\r
                </button>\r
              ))}\r
            </div>\r
            <button\r
              type="button"\r
              aria-pressed={rounded}\r
              onClick={() => setRounded((current) => !current)}\r
              className={\`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-medium \${\r
                rounded\r
                  ? "border-slate-900 bg-slate-900 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              둥글게\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {accent.label} · {rounded ? "둥근 모서리" : "기본 모서리"} — 직접 고른 조합일수록 애착이\r
        생겨요\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function IkeaEffectDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="ikea-effect"\r
      serviceLabel="피그마 예시"\r
      serviceDemo={<FigmaExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "고정된 기본 화면",\r
            note: "손댈 여지가 없으면 남의 화면처럼 느껴져 금방 떠나요",\r
            content: (\r
              <DiffMark label="참여 단계 없음">\r
                <p className="text-sm font-bold">기본 대시보드</p>\r
                <p className="mt-1 text-xs text-slate-500">모두에게 똑같은 고정 배치</p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "직접 골라 완성한 화면",\r
            note: "색·위젯을 몇 가지만 직접 골라도 ‘내 공간’으로 애착이 생겨요",\r
            content: (\r
              <DiffMark label="간단한 직접 참여">\r
                <p className="text-sm font-bold text-blue-800">내 워크스페이스</p>\r
                <p className="mt-1 text-xs text-slate-600">직접 고른 테마와 즐겨찾기 위젯 배치</p>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};