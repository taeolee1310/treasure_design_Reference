var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["styled", "이 스타일"],\r
  ["plain", "기본 글자"],\r
] as const;\r
\r
/** The same phrase as every typography style entry, set as 네오 브루털리즘 타이포그래피. */\r
export function NeoBrutalistTypographyDemo() {\r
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
              name="neo-brutalist-typography-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid h-48 place-content-center justify-items-center gap-3 overflow-hidden rounded-3xl px-4 text-center bg-yellow-200">\r
        {mode === "styled" ? (\r
          <p className="text-5xl flex gap-[0.15em] font-black text-black">\r
            <span className="-rotate-2 rounded-[0.1em] border-[0.06em] border-black bg-white px-[0.15em] shadow-[0.08em_0.08em_0_#000]">\r
              주말\r
            </span>\r
            <span className="rotate-2 rounded-[0.1em] border-[0.06em] border-black bg-pink-400 px-[0.15em] shadow-[0.08em_0.08em_0_#000]">\r
              마켓\r
            </span>\r
          </p>\r
        ) : (\r
          <p className="text-5xl text-black">주말 마켓</p>\r
        )}\r
        <p className="text-xs text-black">11월 29일 서울숲</p>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};