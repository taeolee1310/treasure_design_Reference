var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
export function NaggingDemo() {\r
  return (\r
    <ConceptCompare\r
      tone="dark-pattern"\r
      left={{\r
        label: "다크 패턴",\r
        note: "닫아도 다음 화면에서 또 물어요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">알림을 켜 주세요</p>\r
            <DiffMark label="반복 요청·거절 선택지 없음" className="mt-1.5">\r
              <p className="text-xs font-medium text-rose-600">오늘 3번째 요청</p>\r
              <button\r
                type="button"\r
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white py-1.5 text-sm"\r
              >\r
                나중에\r
              </button>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
      right={{\r
        label: "바른 방법",\r
        note: "다시 묻지 않기를 존중해요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">알림을 켜 주세요</p>\r
            <DiffMark label="영구 거절 선택지 제공" className="mt-1.5">\r
              <p className="text-xs text-slate-500">한 번만 물어요</p>\r
              <div className="mt-2 grid grid-cols-2 gap-1.5">\r
                <button\r
                  type="button"\r
                  className="rounded-lg border border-slate-200 bg-white py-1.5 text-xs font-medium"\r
                >\r
                  나중에\r
                </button>\r
                <button\r
                  type="button"\r
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-xs font-medium"\r
                >\r
                  다시 묻지 않기\r
                </button>\r
              </div>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};