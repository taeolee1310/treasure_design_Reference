var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function KarrotListingExample() {\r
  const [preset, setPreset] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">당근</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!preset}\r
              onClick={() => setPreset(false)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                !preset ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              직접 입력\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={preset}\r
              onClick={() => setPreset(true)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                preset ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              기본값 자동 채움\r
            </button>\r
          </div>\r
          <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">\r
            <div className="flex items-center justify-between">\r
              <span className="font-semibold text-slate-900">내 물건 팔기</span>\r
              <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">\r
                {preset ? "약 1분 완료" : "입력 6개"}\r
              </span>\r
            </div>\r
            <p className="text-[11px] text-slate-600">\r
              {preset\r
                ? "성수동 · 거래 장소 자동 입력됨 · 제목만 쓰면 끝"\r
                : "동네, 카테고리, 장소, 가격을 모두 직접 입력"}\r
            </p>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {preset\r
          ? "기본값과 짧은 예상 시간을 주면 망설임 없이 금방 등록을 마쳐요"\r
          : "모든 칸이 비어 있으면 작성이 길어지고 중간에 이탈하기 쉬워요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function ParkinsonsLawDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="parkinsons-law"\r
      serviceLabel="당근 예시"\r
      serviceDemo={<KarrotListingExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "범위·시간 안내 없음",\r
            note: "끝이 보이지 않는 빈 양식은 작성이 길어지고 이탈하기 쉬워요",\r
            content: (\r
              <DiffMark label="예상 시간·자동 채움 없음">\r
                <div className="space-y-1.5 text-xs text-slate-600">\r
                  <p className="font-medium text-slate-800">프로필 작성</p>\r
                  <p>모든 항목을 직접 입력해 주세요.</p>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "짧은 목표와 기본값 제공",\r
            note: "예상 시간과 자동 완성을 함께 두면 작업이 그 안에 맞춰 끝나요",\r
            content: (\r
              <DiffMark label="약 1분 · 2단계 안내 + 기본값">\r
                <div className="space-y-1.5 text-xs">\r
                  <div className="flex items-center justify-between">\r
                    <p className="font-medium text-slate-900">프로필 작성</p>\r
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">\r
                      약 1분 · 2단계\r
                    </span>\r
                  </div>\r
                  <p className="text-slate-600">기본 정보가 자동으로 채워져 있어요.</p>\r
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