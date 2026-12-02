var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
export function RoachMotelDemo() {\r
  return (\r
    <ConceptCompare\r
      tone="dark-pattern"\r
      left={{\r
        label: "다크 패턴",\r
        note: "가입은 버튼 하나인데 해지는 전화로만 돼요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">구독 중 · 월 9,900원</p>\r
            <DiffMark label="전화 해지만 흐리게 안내" className="mt-2.5">\r
              <p className="text-[11px] text-slate-400">\r
                해지는 고객센터(평일 10~17시)로 전화해 주세요\r
              </p>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
      right={{\r
        label: "바른 방법",\r
        note: "가입한 곳에서 같은 방법으로 해지해요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">구독 중 · 월 9,900원</p>\r
            <DiffMark label="가입한 화면에서 바로 해지" className="mt-2.5">\r
              <button\r
                type="button"\r
                className="w-full rounded-lg border border-rose-300 bg-white py-1.5 text-sm font-medium text-rose-700"\r
              >\r
                구독 해지\r
              </button>\r
              <p className="mt-1.5 text-xs text-slate-600">\r
                다음 결제일 12월 1일까지 이용할 수 있어요\r
              </p>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};