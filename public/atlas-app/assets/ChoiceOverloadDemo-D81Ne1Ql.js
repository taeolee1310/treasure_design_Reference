var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["example", "넷플릭스 예시"],\r
  ["a", "잼 24가지"],\r
  ["b", "6가지와 추천"],\r
] as const;\r
\r
type Mode = (typeof MODES)[number][0];\r
type CatalogView = "all" | "top10";\r
\r
const TOP_TITLES = [\r
  { rank: 1, title: "서울 느와르", genre: "스릴러" },\r
  { rank: 2, title: "겨울 정원", genre: "드라마" },\r
  { rank: 3, title: "궤도 여행", genre: "SF" },\r
] as const;\r
\r
export function ChoiceOverloadDemo() {\r
  const [mode, setMode] = useState<Mode>("example");\r
  const [view, setView] = useState<CatalogView>("top10");\r
  const [playingTitle, setPlayingTitle] = useState<string | null>(null);\r
\r
  const statusText =\r
    mode === "a"\r
      ? "종류가 너무 많아 비교하다 그냥 지나쳐요"\r
      : mode === "b"\r
        ? "고를 수를 줄이고 처음 고를 것을 추천하면 결정하기 쉬워요"\r
        : view === "all"\r
          ? "전체 24편이 한 번에 보이면 비교하다 결정을 미루기 쉬워요"\r
          : playingTitle\r
            ? \`\${playingTitle} 재생 중 · 오늘의 TOP 10으로 후보를 좁혀 빠르게 골랐어요\`\r
            : "오늘의 TOP 10으로 후보를 좁히면 바로 재생할 작품을 고르기 쉬워요";\r
\r
  return (\r
    <section className="grid w-80 gap-3 text-slate-900">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">\r
        <legend className="sr-only">비교</legend>\r
        {MODES.map(([value, label]) => (\r
          <label\r
            key={value}\r
            className="flex-1 cursor-pointer rounded-md py-1.5 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="choice-overload-mode"\r
              className="sr-only"\r
              checked={mode === value}\r
              onChange={() => setMode(value)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="min-h-48 rounded-3xl border border-slate-200 bg-white p-4">\r
        {mode === "example" ? (\r
          <div className="flex flex-col gap-2">\r
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
              <span className="font-semibold text-slate-700">넷플릭스</span>\r
              <span>공식 동작을 바탕으로 재구성한 예시</span>\r
            </div>\r
            <div className="flex h-36 flex-col justify-between rounded-2xl bg-slate-950 p-2.5 text-white">\r
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-white/10 p-0.5 text-[11px]">\r
                <button\r
                  type="button"\r
                  aria-pressed={view === "all"}\r
                  onClick={() => {\r
                    setView("all");\r
                    setPlayingTitle(null);\r
                  }}\r
                  className={\`rounded-md py-1 font-semibold \${\r
                    view === "all" ? "bg-white text-slate-950" : "text-slate-300 hover:text-white"\r
                  }\`}\r
                >\r
                  전체 24편\r
                </button>\r
                <button\r
                  type="button"\r
                  aria-pressed={view === "top10"}\r
                  onClick={() => setView("top10")}\r
                  className={\`rounded-md py-1 font-semibold \${\r
                    view === "top10" ? "bg-red-600 text-white" : "text-slate-300 hover:text-white"\r
                  }\`}\r
                >\r
                  오늘의 TOP 10\r
                </button>\r
              </div>\r
              {view === "all" ? (\r
                <div className="grid grid-cols-6 gap-1">\r
                  {Array.from({ length: 18 }, (_, index) => (\r
                    <span\r
                      key={index}\r
                      className="h-6 rounded bg-slate-800/90 text-center text-[9px] leading-6 text-slate-400"\r
                    >\r
                      {index + 1}\r
                    </span>\r
                  ))}\r
                </div>\r
              ) : (\r
                <div className="grid grid-cols-3 gap-1.5">\r
                  {TOP_TITLES.map((item) => {\r
                    const selected = playingTitle === item.title;\r
                    return (\r
                      <button\r
                        key={item.title}\r
                        type="button"\r
                        aria-pressed={selected}\r
                        onClick={() => setPlayingTitle(item.title)}\r
                        className={\`flex h-20 flex-col justify-between rounded-xl border p-2 text-left \${\r
                          selected\r
                            ? "border-red-500 bg-red-950/60"\r
                            : "border-white/15 bg-slate-900 hover:border-white/40"\r
                        }\`}\r
                      >\r
                        <span className="text-xs font-black text-red-500">{item.rank}</span>\r
                        <span>\r
                          <span className="block text-[11px] font-bold leading-tight">\r
                            {item.title}\r
                          </span>\r
                          <span className="block text-[10px] text-slate-400">\r
                            {selected ? "재생 중" : item.genre}\r
                          </span>\r
                        </span>\r
                      </button>\r
                    );\r
                  })}\r
                </div>\r
              )}\r
            </div>\r
          </div>\r
        ) : mode === "a" ? (\r
          <>\r
            <p className="mb-2 text-sm font-bold">잼 고르기</p>\r
            <div className="grid grid-cols-6 gap-1">\r
              {Array.from({ length: 24 }, (_, index) => (\r
                <span\r
                  key={index}\r
                  className="size-8 rounded-full"\r
                  style={{ background: \`hsl(\${index * 15} 70% 70%)\` }}\r
                />\r
              ))}\r
            </div>\r
          </>\r
        ) : (\r
          <>\r
            <p className="mb-2 text-sm font-bold">잼 고르기</p>\r
            <div className="grid grid-cols-6 gap-1">\r
              {Array.from({ length: 6 }, (_, index) => (\r
                <span\r
                  key={index}\r
                  className="size-8 rounded-full"\r
                  style={{ background: \`hsl(\${index * 60} 70% 70%)\` }}\r
                />\r
              ))}\r
            </div>\r
            <p className="mt-2 text-xs text-slate-600">처음이라면 딸기잼을 추천해요</p>\r
          </>\r
        )}\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {statusText}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};