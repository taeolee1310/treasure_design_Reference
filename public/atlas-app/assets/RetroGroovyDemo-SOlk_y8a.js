var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["styled", "이 스타일"],\r
  ["plain", "기본 글자"],\r
] as const;\r
\r
/** The same phrase as every typography style entry, set as 레트로 그루비. */\r
export function RetroGroovyDemo() {\r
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
              name="retro-groovy-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid h-48 place-content-center justify-items-center gap-3 overflow-hidden rounded-3xl px-4 text-center bg-orange-100">\r
        {mode === "styled" ? (\r
          <p\r
            aria-label="주말 마켓"\r
            className="text-5xl flex font-black text-orange-500 [text-shadow:0.05em_0.05em_0_#facc15,0.1em_0.1em_0_#9a3412]"\r
          >\r
            {Array.from("주말 마켓").map((char, index) => (\r
              <span\r
                key={index}\r
                aria-hidden="true"\r
                className="inline-block whitespace-pre"\r
                style={{\r
                  transform: \`translateY(\${Math.sin(index * 1.1) * 0.12}em) rotate(\${Math.sin(index * 1.3) * 8}deg)\`,\r
                }}\r
              >\r
                {char}\r
              </span>\r
            ))}\r
          </p>\r
        ) : (\r
          <p className="text-5xl text-slate-900">주말 마켓</p>\r
        )}\r
        <p className="text-xs text-orange-800">11월 29일 서울숲</p>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};