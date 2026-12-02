var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
export function ConfirmshamingDemo() {\r
  return (\r
    <ConceptCompare\r
      tone="dark-pattern"\r
      left={{\r
        label: "다크 패턴",\r
        note: "거절하는 사람을 놀리는 문구예요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">첫 구매 10% 할인 쿠폰 받기</p>\r
            <button\r
              type="button"\r
              className="mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"\r
            >\r
              쿠폰 받기\r
            </button>\r
            <DiffMark label="죄책감 유도 문구" className="mt-2">\r
              <button type="button" className="w-full py-1 text-xs text-slate-500 underline">\r
                아니요, 저는 제값 다 낼게요\r
              </button>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
      right={{\r
        label: "바른 방법",\r
        note: "두 선택지를 같은 말투로 써요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">첫 구매 10% 할인 쿠폰 받기</p>\r
            <button\r
              type="button"\r
              className="mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"\r
            >\r
              쿠폰 받기\r
            </button>\r
            <DiffMark label="중립 문구·같은 비중" className="mt-2">\r
              <button\r
                type="button"\r
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 text-sm"\r
              >\r
                괜찮아요\r
              </button>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};