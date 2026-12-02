var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["styled", "이 스타일"],\r
  ["plain", "기본 글자"],\r
] as const;\r
\r
/** The same phrase as every typography style entry, set as 콜라주. */\r
export function CutoutCollageDemo() {\r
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
              name="cutout-collage-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid h-48 place-content-center justify-items-center gap-3 overflow-hidden rounded-3xl px-4 text-center bg-stone-200">\r
        {mode === "styled" ? (\r
          <p aria-label="주말 마켓" className="text-5xl flex gap-[0.05em] font-black">\r
            {Array.from("주말 마켓").map((char, index) => (\r
              <span\r
                key={index}\r
                aria-hidden="true"\r
                className={\`inline-block whitespace-pre px-[0.06em] \${char === " " ? "" : ["bg-rose-300 font-serif", "bg-white font-mono", "bg-sky-300", "bg-black text-white font-serif", "bg-amber-300"][index % 5]}\`}\r
                style={{ transform: \`rotate(\${((index * 37) % 11) - 5}deg)\` }}\r
              >\r
                {char}\r
              </span>\r
            ))}\r
          </p>\r
        ) : (\r
          <p className="text-5xl text-slate-900">주말 마켓</p>\r
        )}\r
        <p className="text-xs text-stone-600">11월 29일 서울숲</p>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};