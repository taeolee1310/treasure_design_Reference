var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["styled", "이 스타일"],\r
  ["plain", "기본 글자"],\r
] as const;\r
\r
/** The same phrase as every typography style entry, set as 코믹 팝아트. */\r
export function ComicPopArtDemo() {\r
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
              name="comic-pop-art-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid h-48 place-content-center justify-items-center gap-3 overflow-hidden rounded-3xl px-4 text-center bg-yellow-300 bg-[radial-gradient(circle,rgba(239,68,68,0.35)_1.5px,transparent_1.6px)] bg-[length:8px_8px]">\r
        {mode === "styled" ? (\r
          <p className="text-5xl -rotate-3 font-black text-white italic [-webkit-text-stroke:0.04em_#000] [text-shadow:0.07em_0.07em_0_#ef4444]">\r
            주말 마켓\r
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