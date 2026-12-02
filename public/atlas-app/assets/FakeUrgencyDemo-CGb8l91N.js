var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
export function FakeUrgencyDemo() {\r
  return (\r
    <ConceptCompare\r
      tone="dark-pattern"\r
      left={{\r
        label: "다크 패턴",\r
        note: "새로고침하면 시간이 다시 처음부터 시작돼요",\r
        content: (\r
          <DiffMark label="반복 초기화되는 카운트다운">\r
            <p className="rounded-lg bg-rose-600 px-3 py-2 text-center text-sm font-bold text-white tabular-nums">\r
              특가 종료까지 09:59\r
            </p>\r
            <p className="mt-1.5 text-center text-[11px] text-slate-500">\r
              새로고침하면 다시 10:00부터\r
            </p>\r
          </DiffMark>\r
        ),\r
      }}\r
      right={{\r
        label: "바른 방법",\r
        note: "실제로 끝나는 날짜와 시간을 알려요",\r
        content: (\r
          <DiffMark label="고정된 실제 마감 일시">\r
            <p className="rounded-lg bg-slate-100 px-3 py-2 text-center text-sm font-semibold tabular-nums">\r
              특가는 11월 30일 23:59에 끝나요\r
            </p>\r
          </DiffMark>\r
        ),\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};