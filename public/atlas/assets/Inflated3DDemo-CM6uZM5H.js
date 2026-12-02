var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["styled", "이 스타일"],\r
  ["plain", "기본 글자"],\r
] as const;\r
\r
/** The same phrase as every typography style entry, set as 인플레이트 3D. */\r
export function Inflated3DDemo() {\r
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
              name="inflated-three-d-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid h-48 place-content-center justify-items-center gap-3 overflow-hidden rounded-3xl px-4 text-center bg-sky-100">\r
        {mode === "styled" ? (\r
          <p className="text-5xl font-black tracking-tight text-pink-400 [-webkit-text-stroke:0.03em_white] [text-shadow:0_0.04em_0_#f472b6,0_0.08em_0_#db2777,0_0.14em_0.12em_rgba(0,0,0,0.25)]">\r
            주말 마켓\r
          </p>\r
        ) : (\r
          <p className="text-5xl text-slate-900">주말 마켓</p>\r
        )}\r
        <p className="text-xs text-sky-700">11월 29일 서울숲</p>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};