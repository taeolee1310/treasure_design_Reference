var e=`import { useState } from "react";\r
import {\r
  PageTransition,\r
  type PageTransitionKind,\r
} from "@/shared/ui/patterns/page-transition/PageTransition";\r
\r
const KINDS: { value: PageTransitionKind; label: string }[] = [\r
  { value: "push", label: "푸시" },\r
  { value: "fade", label: "페이드" },\r
  { value: "modal", label: "모달" },\r
];\r
const ROWS = ["알림", "개인정보", "화면"];\r
\r
export function PageTransitionDemo() {\r
  const [kind, setKind] = useState<PageTransitionKind>("push");\r
  const [screen, setScreen] = useState<string | null>(null);\r
  const [direction, setDirection] = useState<"forward" | "back">("forward");\r
\r
  function open(row: string) {\r
    setDirection("forward");\r
    setScreen(row);\r
  }\r
\r
  function back() {\r
    setDirection("back");\r
    setScreen(null);\r
  }\r
\r
  return (\r
    <section className="w-full max-w-xs">\r
      <fieldset className="mb-3 flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">\r
        <legend className="sr-only">전환 방식</legend>\r
        {KINDS.map((item) => (\r
          <label\r
            key={item.value}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm"\r
          >\r
            <input\r
              type="radio"\r
              name="page-kind"\r
              className="sr-only"\r
              checked={kind === item.value}\r
              onChange={() => setKind(item.value)}\r
            />\r
            {item.label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="h-56 overflow-hidden rounded-2xl border border-slate-200 bg-white">\r
        <PageTransition screenKey={screen ?? "home"} kind={kind} direction={direction}>\r
          {screen === null ? (\r
            <div>\r
              <h3 className="border-b border-slate-100 px-4 py-3 text-sm font-semibold text-slate-900">\r
                설정\r
              </h3>\r
              <ul className="text-sm">\r
                {ROWS.map((row) => (\r
                  <li key={row}>\r
                    <button\r
                      type="button"\r
                      onClick={() => open(row)}\r
                      className="flex w-full justify-between border-b border-slate-100 px-4 py-3 text-left hover:bg-slate-50"\r
                    >\r
                      {row}\r
                      <span aria-hidden="true" className="text-slate-400">\r
                        ›\r
                      </span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          ) : (\r
            <div className="h-full bg-slate-50">\r
              <div className="flex items-center gap-2 border-b border-slate-100 bg-white px-2 py-2">\r
                <button\r
                  type="button"\r
                  onClick={back}\r
                  className="rounded-md px-2 py-1 text-sm text-blue-700"\r
                >\r
                  {kind === "modal" ? "닫기" : "‹ 설정"}\r
                </button>\r
                <h3 className="text-sm font-semibold text-slate-900">{screen}</h3>\r
              </div>\r
              <p className="p-4 text-sm text-slate-700">{screen} 설정 화면</p>\r
            </div>\r
          )}\r
        </PageTransition>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};