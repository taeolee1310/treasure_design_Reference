var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function StripeExample() {\r
  const [chunked, setChunked] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">스트라이프</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <div>\r
            <p className="text-[11px] font-medium text-slate-600">카드 번호</p>\r
            <p className="mt-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide text-slate-900 tabular-nums">\r
              {chunked ? "4242 4242 4242 4242" : "4242424242424242"}\r
            </p>\r
          </div>\r
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!chunked}\r
              onClick={() => setChunked(false)}\r
              className={\`cursor-pointer rounded-md border py-1 font-medium \${\r
                !chunked\r
                  ? "border-slate-900 bg-slate-900 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              16자리 붙이기\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={chunked}\r
              onClick={() => setChunked(true)}\r
              className={\`cursor-pointer rounded-md border py-1 font-medium \${\r
                chunked\r
                  ? "border-indigo-600 bg-indigo-600 text-white"\r
                  : "border-slate-200 bg-white text-slate-700"\r
              }\`}\r
            >\r
              4자리씩 묶기\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {chunked\r
          ? "4자리씩 4묶음으로 나누면 자릿수와 오타를 한눈에 확인해요"\r
          : "16자리를 붙이면 어디까지 읽었는지 시선이 쉽게 흔들려요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function MillersLawDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="millers-law"\r
      serviceLabel="스트라이프 예시"\r
      serviceDemo={<StripeExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "한꺼번에 나열",\r
            note: "긴 번호가 이어져 있으면 중간 자릿수를 놓치기 쉬워요",\r
            content: (\r
              <>\r
                <p className="text-xs text-slate-500">연락처 확인</p>\r
                <DiffMark label="구분 없는 11자리" className="mt-2">\r
                  <p className="font-mono text-sm font-bold tabular-nums">01048291034</p>\r
                </DiffMark>\r
              </>\r
            ),\r
          }}\r
          right={{\r
            label: "묶음으로 나누기",\r
            note: "3~4자리씩 끊어 보여 주면 단기 기억 부담이 확 줄어요",\r
            content: (\r
              <>\r
                <p className="text-xs text-slate-500">연락처 확인</p>\r
                <DiffMark label="3묶음 청킹" className="mt-2">\r
                  <p className="font-mono text-sm font-bold tabular-nums">010-4829-1034</p>\r
                </DiffMark>\r
              </>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};