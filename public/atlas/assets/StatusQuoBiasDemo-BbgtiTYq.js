var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function GitHubPreviewExample() {\r
  const [newUi, setNewUi] = useState(false);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">깃허브</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="space-y-1 rounded-lg border border-slate-200 bg-white p-2.5">\r
            <div className="flex items-center justify-between">\r
              <span className="font-semibold text-slate-900">\r
                {newUi ? "새 이슈 화면 체험 중" : "기존 이슈 화면"}\r
              </span>\r
              <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">\r
                {newUi ? "언제든 복귀 가능" : "미리보기"}\r
              </span>\r
            </div>\r
            <p className="text-[11px] text-slate-600">\r
              {newUi\r
                ? "하위 작업과 필터가 정리됐어요. 불편하면 바로 되돌릴 수 있어요."\r
                : "기존 단축키와 데이터는 그대로 유지돼요."}\r
            </p>\r
          </div>\r
          <button\r
            type="button"\r
            aria-pressed={newUi}\r
            onClick={() => setNewUi((value) => !value)}\r
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-[11px] font-medium text-white hover:bg-slate-800"\r
          >\r
            {newUi ? "이전 화면으로 돌아가기" : "새 화면 체험해 보기"}\r
          </button>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {newUi\r
          ? "언제든 이전 화면으로 돌아갈 수 있으면 사용자가 새 기능을 부담 없이 써 봐요"\r
          : "기존 데이터 유지와 되돌리기 경로를 함께 알려 주면 전환 저항이 줄어요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function StatusQuoBiasDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="status-quo-bias"\r
      serviceLabel="깃허브 예시"\r
      serviceDemo={<GitHubPreviewExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "전환 부담만 큰 안내",\r
            note: "바꾸면 무엇이 달라지는지 몰라 지금 설정을 그대로 두게 돼요",\r
            content: (\r
              <DiffMark label="변경 영향·복귀 안내 부재">\r
                <div className="space-y-1 text-xs">\r
                  <p className="font-medium text-slate-900">새 요금제로 변경하시겠어요?</p>\r
                  <p className="text-slate-500">현재: 월 12,000원</p>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "차이와 되돌리기 명시",\r
            note: "절약 금액과 언제든 원래대로 돌아갈 수 있음을 알리면 전환 부담이 줄어요",\r
            content: (\r
              <DiffMark label="차이 비교 + 언제든 복귀 가능">\r
                <div className="space-y-1 text-xs">\r
                  <p className="font-medium text-slate-900">월 3,000원 절약 · 기능 동일</p>\r
                  <p className="text-blue-700">언제든 이전 요금제로 바로 복귀 가능</p>\r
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