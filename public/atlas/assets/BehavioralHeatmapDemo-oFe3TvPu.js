var e=`import { useState } from "react";\r
\r
const MODES = {\r
  click: { label: "클릭", note: "누를 수 없는 사진에 클릭이 몰려요" },\r
  scroll: { label: "스크롤", note: "리뷰까지 내려오는 사람은 25%예요" },\r
};\r
\r
const SPOTS = [\r
  { left: "50%", top: "18%", size: 90, strength: 0.75 },\r
  { left: "68%", top: "54%", size: 46, strength: 0.5 },\r
  { left: "24%", top: "40%", size: 30, strength: 0.3 },\r
];\r
\r
const DEPTH = [\r
  { top: "0%", label: "100%" },\r
  { top: "45%", label: "60%" },\r
  { top: "78%", label: "25%" },\r
];\r
\r
export function BehavioralHeatmapDemo() {\r
  const [mode, setMode] = useState<keyof typeof MODES>("click");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">보기</legend>\r
        {(Object.keys(MODES) as (keyof typeof MODES)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="heatmap-mode"\r
              className="sr-only"\r
              checked={mode === id}\r
              onChange={() => setMode(id)}\r
            />\r
            {MODES[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="relative overflow-hidden rounded-xl border border-slate-200 text-xs">\r
        <div aria-hidden="true" className="grid gap-2 p-3">\r
          <span className="h-24 rounded-lg bg-slate-200" />\r
          <span className="text-sm font-semibold text-slate-900">린넨 셔츠 · 39,000원</span>\r
          <span className="justify-self-end rounded-md bg-slate-900 px-3 py-1 text-white">\r
            담기\r
          </span>\r
          <span className="h-2 w-5/6 rounded bg-slate-100" />\r
          <span className="h-2 w-2/3 rounded bg-slate-100" />\r
          <span className="pt-2 text-slate-500">리뷰 128개</span>\r
          <span className="h-2 w-3/4 rounded bg-slate-100" />\r
        </div>\r
        {mode === "click" ? (\r
          SPOTS.map((spot) => (\r
            <span\r
              key={spot.top}\r
              aria-hidden="true"\r
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"\r
              style={{\r
                left: spot.left,\r
                top: spot.top,\r
                width: spot.size,\r
                height: spot.size,\r
                background: \`radial-gradient(circle, rgb(239 68 68 / \${spot.strength}), rgb(251 191 36 / 0.25) 55%, transparent 72%)\`,\r
              }}\r
            />\r
          ))\r
        ) : (\r
          <>\r
            <span\r
              aria-hidden="true"\r
              className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/10 to-slate-900/45"\r
            />\r
            {DEPTH.map((line) => (\r
              <span\r
                key={line.label}\r
                aria-hidden="true"\r
                className="absolute inset-x-0 border-t border-dashed border-slate-500"\r
                style={{ top: line.top }}\r
              >\r
                <b className="absolute right-1 bg-white px-1 text-slate-900">{line.label}</b>\r
              </span>\r
            ))}\r
          </>\r
        )}\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {MODES[mode].note}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};