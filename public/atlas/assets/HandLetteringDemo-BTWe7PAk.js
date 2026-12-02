var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["styled", "이 스타일"],\r
  ["plain", "기본 글자"],\r
] as const;\r
\r
/** The same phrase as every typography style entry, set as 핸드레터링. */\r
export function HandLetteringDemo() {\r
  const [mode, setMode] = useState<"styled" | "plain">("styled");\r
  return (\r
    <section className="grid w-80 gap-3">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">\r
        <legend className="sr-only">비교</legend>\r
        {MODES.map(([value, label]) => (\r
          <label\r
            key={value}\r
            className="flex-1 cursor-pointer rounded-md py-1.5 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="hand-lettering-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid h-48 place-content-center justify-items-center gap-3 overflow-hidden rounded-3xl px-4 text-center bg-rose-50">\r
        {mode === "styled" ? (\r
          <p className="text-5xl relative inline-block -rotate-3 font-[cursive] font-bold text-rose-700 italic">\r
            주말 마켓\r
            <svg\r
              aria-hidden="true"\r
              viewBox="0 0 100 10"\r
              className="absolute -bottom-[0.25em] left-0 h-[0.25em] w-full"\r
              preserveAspectRatio="none"\r
            >\r
              <path\r
                d="M2 6 C 20 2, 40 9, 60 5 S 90 3, 98 6"\r
                fill="none"\r
                stroke="currentColor"\r
                strokeWidth="2.5"\r
                strokeLinecap="round"\r
              />\r
            </svg>\r
          </p>\r
        ) : (\r
          <p className="text-5xl text-slate-900">주말 마켓</p>\r
        )}\r
        <p className="text-xs text-rose-700">11월 29일 서울숲</p>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};