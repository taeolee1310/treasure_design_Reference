var e=`import { useState } from "react";\r
\r
import { SplitView } from "@/shared/ui/patterns/split-view/SplitView";\r
\r
const MAILS = [\r
  {\r
    id: "a",\r
    subject: "시안 확인 부탁드려요",\r
    body: "수정한 시안을 올렸어요. 오늘 안에 봐 주세요.",\r
  },\r
  { id: "b", subject: "회의록 공유해요", body: "어제 회의에서 정한 일정이에요." },\r
  { id: "c", subject: "점심 메뉴 투표", body: "오늘 점심은 투표로 정해요." },\r
] as const;\r
\r
export function SplitViewDemo() {\r
  const [wide, setWide] = useState(true);\r
  const [openId, setOpenId] = useState<string | null>("a");\r
  const mail = MAILS.find((item) => item.id === openId) ?? MAILS[0];\r
\r
  return (\r
    <div className="space-y-2">\r
      <div role="group" aria-label="화면 폭" className="flex justify-center gap-1 text-xs">\r
        {[\r
          [true, "넓은 화면"],\r
          [false, "좁은 화면"],\r
        ].map(([value, label]) => (\r
          <button\r
            key={String(label)}\r
            type="button"\r
            aria-pressed={wide === value}\r
            onClick={() => setWide(value as boolean)}\r
            className="rounded-md border border-slate-300 px-2 py-1 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
          >\r
            {label}\r
          </button>\r
        ))}\r
      </div>\r
      <div\r
        className="mx-auto h-56 overflow-hidden rounded-xl border border-slate-200 bg-white transition-[width] duration-300 motion-reduce:transition-none"\r
        style={{ width: wide ? 420 : 260 }}\r
      >\r
        <SplitView\r
          showDetail={openId !== null}\r
          onBack={() => setOpenId(null)}\r
          backLabel="목록"\r
          list={\r
            <ul className="text-sm">\r
              {MAILS.map((item) => (\r
                <li key={item.id}>\r
                  <button\r
                    type="button"\r
                    aria-current={item.id === openId ? "true" : undefined}\r
                    onClick={() => setOpenId(item.id)}\r
                    className="w-full px-3 py-2.5 text-left hover:bg-slate-50 aria-[current=true]:bg-blue-50"\r
                  >\r
                    {item.subject}\r
                  </button>\r
                </li>\r
              ))}\r
            </ul>\r
          }\r
          detail={\r
            <article className="p-4">\r
              <h3 className="text-sm font-semibold text-slate-900">{mail.subject}</h3>\r
              <p className="mt-2 text-sm text-slate-600">{mail.body}</p>\r
            </article>\r
          }\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};