var e=`import { useId, useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function ApplePrintExample() {\r
  const [advancedOpen, setAdvancedOpen] = useState(false);\r
  const panelId = useId();\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">애플</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="space-y-1.5">\r
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">\r
              <span className="text-slate-500">프린터</span>\r
              <span className="font-medium text-slate-900">거실 프린터</span>\r
            </div>\r
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">\r
              <span className="text-slate-500">매수</span>\r
              <span className="font-medium text-slate-900">1부</span>\r
            </div>\r
          </div>\r
          <div className="space-y-1.5">\r
            <button\r
              type="button"\r
              aria-expanded={advancedOpen}\r
              aria-controls={panelId}\r
              onClick={() => setAdvancedOpen((current) => !current)}\r
              className={\`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 \${\r
                advancedOpen\r
                  ? "border-slate-900 bg-slate-900 text-white"\r
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"\r
              }\`}\r
            >\r
              <span>고급 옵션</span>\r
              <span aria-hidden="true">{advancedOpen ? "접기 ▴" : "펼치기 ▾"}</span>\r
            </button>\r
            <div\r
              id={panelId}\r
              hidden={!advancedOpen}\r
              className="grid grid-cols-2 gap-1.5 text-[11px]"\r
            >\r
              <div className="rounded-lg border border-slate-200 bg-white px-2 py-1.5">\r
                <span className="block text-[10px] text-slate-500">양면 인쇄</span>\r
                <span className="font-medium text-slate-900">끔</span>\r
              </div>\r
              <div className="rounded-lg border border-slate-200 bg-white px-2 py-1.5">\r
                <span className="block text-[10px] text-slate-500">배율</span>\r
                <span className="font-medium text-slate-900">100%</span>\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {advancedOpen\r
          ? "고급 옵션을 펼쳐 양면 인쇄와 배율을 필요할 때만 조절할 수 있어요"\r
          : "자주 쓰는 설정만 먼저 보여 주고, 고급 옵션은 필요할 때만 펼쳐요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function ProgressiveDisclosureDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="progressive-disclosure"\r
      serviceLabel="애플 예시"\r
      serviceDemo={<ApplePrintExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "처음부터 전부 노출",\r
            note: "아직 쓸 일이 없는 옵션까지 한꺼번에 보이면 화면이 복잡해져요",\r
            content: (\r
              <DiffMark label="고급·미사용 옵션까지 한 화면에 표시">\r
                <div className="space-y-1 text-xs text-slate-700">\r
                  <p>매수 · 양면 인쇄 · 배율</p>\r
                  <p className="text-[11px] text-slate-500">예약 날짜(미사용) · 워터마크(미사용)</p>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "필요할 때만 노출",\r
            note: "핵심 설정만 먼저 두고, 고급·조건부 옵션은 필요할 때만 드러내요",\r
            content: (\r
              <DiffMark label="고급 옵션은 펼치고 미사용 옵션은 숨김">\r
                <div className="space-y-1 text-xs font-medium text-slate-800">\r
                  <p>매수 (기본 표시)</p>\r
                  <p className="text-[11px] text-blue-700">\r
                    고급 옵션 펼치기 · 예약 선택 시에만 날짜 표시\r
                  </p>\r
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