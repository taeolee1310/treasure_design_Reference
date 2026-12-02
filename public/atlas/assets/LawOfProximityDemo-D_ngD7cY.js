var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function TossAccountExample() {\r
  const [grouped, setGrouped] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">토스</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!grouped}\r
              onClick={() => setGrouped(false)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                !grouped ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              균일 간격\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={grouped}\r
              onClick={() => setGrouped(true)}\r
              className={\`cursor-pointer rounded-md py-1 font-medium \${\r
                grouped ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"\r
              }\`}\r
            >\r
              여백 묶기\r
            </button>\r
          </div>\r
          <div className={grouped ? "space-y-3" : "space-y-1.5"}>\r
            <div className="flex items-center justify-between">\r
              <div className={grouped ? "space-y-0" : "space-y-1.5"}>\r
                <p className="text-[11px] text-slate-500">토스뱅크 통장</p>\r
                <p className="font-bold text-slate-900">1,240,000원</p>\r
              </div>\r
              <span className="rounded-md bg-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700">\r
                송금\r
              </span>\r
            </div>\r
            <div className="flex items-center justify-between">\r
              <div className={grouped ? "space-y-0" : "space-y-1.5"}>\r
                <p className="text-[11px] text-slate-500">모으기 통장</p>\r
                <p className="font-bold text-slate-900">350,000원</p>\r
              </div>\r
              <span className="rounded-md bg-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700">\r
                채우기\r
              </span>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {grouped\r
          ? "계좌명과 잔액을 가깝게 두고 계좌 사이를 띄우면 선 없이도 짝이 바로 보여요"\r
          : "모든 줄 간격이 비슷하면 계좌와 잔액의 경계가 흐려져요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function LawOfProximityDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="law-of-proximity"\r
      serviceLabel="토스 예시"\r
      serviceDemo={<TossAccountExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "간격이 균일한 배치",\r
            note: "라벨과 입력칸 사이가 항목 간격과 같아 어느 짝인지 헷갈려요",\r
            content: (\r
              <DiffMark label="모든 세로 간격이 동일">\r
                <div className="space-y-2 text-xs">\r
                  <p className="text-slate-600">이름</p>\r
                  <div className="h-6 rounded border border-slate-300 bg-white px-2 leading-6 text-slate-700">\r
                    김하늘\r
                  </div>\r
                  <p className="text-slate-600">이메일</p>\r
                  <div className="h-6 rounded border border-slate-300 bg-white px-2 leading-6 text-slate-700">\r
                    sky@example.com\r
                  </div>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "가까이 묶은 배치",\r
            note: "관련 요소는 가깝게 두고 다른 항목은 넓게 띄워 그룹이 바로 보여요",\r
            content: (\r
              <DiffMark label="짝은 좁게, 항목 사이는 넓게">\r
                <div className="space-y-3.5 text-xs">\r
                  <div className="space-y-0.5">\r
                    <p className="font-medium text-slate-700">이름</p>\r
                    <div className="h-6 rounded border border-slate-300 bg-white px-2 leading-6 text-slate-800">\r
                      김하늘\r
                    </div>\r
                  </div>\r
                  <div className="space-y-0.5">\r
                    <p className="font-medium text-slate-700">이메일</p>\r
                    <div className="h-6 rounded border border-slate-300 bg-white px-2 leading-6 text-slate-800">\r
                      sky@example.com\r
                    </div>\r
                  </div>\r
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