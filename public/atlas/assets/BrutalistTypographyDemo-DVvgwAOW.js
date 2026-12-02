var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["styled", "이 스타일"],\r
  ["plain", "기본 글자"],\r
] as const;\r
\r
/** The same phrase as every typography style entry, set as 브루털리즘 타이포그래피. */\r
export function BrutalistTypographyDemo() {\r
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
              name="brutalist-typography-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid h-48 place-content-center justify-items-center gap-3 overflow-hidden rounded-3xl px-4 text-center bg-white">\r
        {mode === "styled" ? (\r
          <p className="text-5xl relative leading-[0.8] font-black tracking-tighter text-black">\r
            <span className="block scale-125 origin-left">주말</span>\r
            <span className="relative -mt-[0.1em] ml-[0.6em] block bg-red-600 px-[0.05em] text-white">\r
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