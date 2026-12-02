var e=`import { useState } from "react";\r
import { Spring } from "@/shared/ui/patterns/spring/Spring";\r
\r
const PRESETS = [\r
  { label: "통통 튀게", stiffness: 260, damping: 10 },\r
  { label: "부드럽게", stiffness: 120, damping: 20 },\r
];\r
\r
export function SpringDemo() {\r
  const [right, setRight] = useState(false);\r
  const [preset, setPreset] = useState(PRESETS[0]!);\r
\r
  return (\r
    <section className="w-full max-w-xs">\r
      <div className="relative h-16 rounded-2xl bg-slate-100 px-2">\r
        <Spring to={right ? 216 : 0} stiffness={preset.stiffness} damping={preset.damping}>\r
          {(value) => (\r
            <span\r
              className="absolute top-3 left-2 size-10 rounded-full bg-blue-600 shadow"\r
              style={{ transform: \`translateX(\${value}px)\` }}\r
            />\r
          )}\r
        </Spring>\r
      </div>\r
      <div className="mt-3 flex items-center justify-between gap-2">\r
        <fieldset className="flex gap-1 text-xs">\r
          <legend className="sr-only">움직임</legend>\r
          {PRESETS.map((item) => (\r
            <label\r
              key={item.label}\r
              className="cursor-pointer rounded-md border border-slate-200 px-2 py-1 has-checked:border-slate-900 has-checked:font-semibold"\r
            >\r
              <input\r
                type="radio"\r
                name="spring-preset"\r
                className="sr-only"\r
                checked={preset === item}\r
                onChange={() => setPreset(item)}\r
              />\r
              {item.label}\r
            </label>\r
          ))}\r
        </fieldset>\r
        <button\r
          type="button"\r
          onClick={() => setRight((value) => !value)}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"\r
        >\r
          {right ? "왼쪽으로" : "오른쪽으로"}\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};