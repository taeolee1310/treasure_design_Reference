var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["styled", "이 스타일"],\r
  ["plain", "기본 글자"],\r
] as const;\r
\r
/** The same phrase as every typography style entry, set as 바우하우스. */\r
export function BauhausDemo() {\r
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
              name="bauhaus-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid h-48 place-content-center justify-items-center gap-3 overflow-hidden rounded-3xl px-4 text-center bg-amber-50">\r
        {mode === "styled" ? (\r
          <p className="text-5xl relative font-black text-slate-900">\r
            <span\r
              aria-hidden="true"\r
              className="absolute -top-[0.2em] -left-[0.3em] size-[0.9em] rounded-full bg-red-500"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="absolute -right-[0.2em] -bottom-[0.15em] size-[0.6em] bg-blue-600"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="absolute top-[0.1em] right-[1.6em] size-0 border-x-[0.3em] border-b-[0.5em] border-x-transparent border-b-yellow-400"\r
            />\r
            <span className="relative">주말 마켓</span>\r
          </p>\r
        ) : (\r
          <p className="text-5xl text-slate-900">주말 마켓</p>\r
        )}\r
        <p className="text-xs text-slate-700">11월 29일 서울숲</p>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};