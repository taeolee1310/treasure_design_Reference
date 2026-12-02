var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
export function DisguisedAdsDemo() {\r
  return (\r
    <ConceptCompare\r
      tone="dark-pattern"\r
      left={{\r
        label: "다크 패턴",\r
        note: "광고가 진짜 다운로드 버튼처럼 보여요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">회의록.pdf</p>\r
            <DiffMark label="광고가 진짜 버튼처럼 위장" className="mt-2">\r
              <button\r
                type="button"\r
                className="w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-bold text-white"\r
              >\r
                다운로드\r
              </button>\r
              <a href="#file" className="mt-1.5 block text-center text-[11px] text-slate-400">\r
                파일 받기 (2.1MB)\r
              </a>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
      right={{\r
        label: "바른 방법",\r
        note: "광고에는 광고라고 표시하고 따로 둬요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">회의록.pdf</p>\r
            <button\r
              type="button"\r
              className="mt-2 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"\r
            >\r
              다운로드 (2.1MB)\r
            </button>\r
            <DiffMark label="광고 라벨·영역 분리" className="mt-2">\r
              <p className="rounded-lg border border-dashed border-slate-300 bg-white p-2 text-xs text-slate-600">\r
                <b>광고</b> 클라우드 저장 공간 100GB\r
              </p>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};