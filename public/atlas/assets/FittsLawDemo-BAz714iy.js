var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["example", "유튜브 예시"],\r
  ["a", "작고 먼 버튼"],\r
  ["b", "크고 가까운 버튼"],\r
] as const;\r
\r
type Mode = (typeof MODES)[number][0];\r
type ControlUsed = "idle" | "center-play" | "wide-skip" | "corner-play";\r
\r
function formatTime(totalSeconds: number) {\r
  const minutes = Math.floor(totalSeconds / 60);\r
  const seconds = totalSeconds % 60;\r
  return \`\${String(minutes).padStart(2, "0")}:\${String(seconds).padStart(2, "0")}\`;\r
}\r
\r
export function FittsLawDemo() {\r
  const [mode, setMode] = useState<Mode>("example");\r
  const [playing, setPlaying] = useState(false);\r
  const [seconds, setSeconds] = useState(70);\r
  const [lastControl, setLastControl] = useState<ControlUsed>("idle");\r
\r
  function skip(delta: number) {\r
    setSeconds((current) => Math.max(0, Math.min(520, current + delta)));\r
    setLastControl("wide-skip");\r
  }\r
\r
  function toggleFromCenter() {\r
    setPlaying((current) => !current);\r
    setLastControl("center-play");\r
  }\r
\r
  function toggleFromCorner() {\r
    setPlaying((current) => !current);\r
    setLastControl("corner-play");\r
  }\r
\r
  const progress = Math.round((seconds / 520) * 100);\r
  const statusText =\r
    mode === "a"\r
      ? "작고 먼 버튼은 누르는 데 오래 걸려요"\r
      : mode === "b"\r
        ? "크고 엄지 가까이 있는 버튼은 빨리 눌러요"\r
        : lastControl === "center-play"\r
          ? "가운데 큰 재생 버튼으로 전환 · 영역이 넓어 대충 눌러도 바로 맞아요"\r
          : lastControl === "wide-skip"\r
            ? \`\${formatTime(seconds)}로 10초 이동 · 가는 막대를 조준하지 않고 넓은 영역으로 바로 넘겨요\`\r
            : lastControl === "corner-play"\r
              ? "구석 작은 재생 버튼으로 전환 · 크기가 작고 가장자리라 정확히 찍어야 해요"\r
              : "구석의 작은 재생 버튼과 가운데 큰 재생·10초 영역을 번갈아 눌러 보세요";\r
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
              name="fitts-law-mode"\r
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
              <span className="font-semibold text-slate-700">유튜브</span>\r
              <span>공식 동작을 바탕으로 재구성한 예시</span>\r
            </div>\r
            <div className="flex h-36 flex-col justify-between rounded-2xl bg-slate-950 p-2.5 text-white">\r
              <div className="flex items-center justify-between text-[10px] text-slate-300">\r
                <span className="tabular-nums">{formatTime(seconds)} / 08:40</span>\r
                <span>{playing ? "재생 중" : "일시정지"}</span>\r
              </div>\r
              <div className="flex items-center gap-2">\r
                <button\r
                  type="button"\r
                  onClick={() => skip(-10)}\r
                  className="flex h-16 flex-1 items-center justify-center rounded-xl bg-white/10 text-xs font-semibold text-slate-100 hover:bg-white/20"\r
                >\r
                  -10초\r
                </button>\r
                <button\r
                  type="button"\r
                  aria-label="가운데 큰 재생 버튼"\r
                  aria-pressed={playing}\r
                  onClick={toggleFromCenter}\r
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-slate-950 hover:bg-slate-200"\r
                >\r
                  {playing ? (\r
                    <svg\r
                      viewBox="0 0 20 20"\r
                      fill="currentColor"\r
                      aria-hidden="true"\r
                      className="size-5"\r
                    >\r
                      <path d="M5.5 4h3v12h-3V4Zm6 0h3v12h-3V4Z" />\r
                    </svg>\r
                  ) : (\r
                    <svg\r
                      viewBox="0 0 20 20"\r
                      fill="currentColor"\r
                      aria-hidden="true"\r
                      className="size-5"\r
                    >\r
                      <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />\r
                    </svg>\r
                  )}\r
                </button>\r
                <button\r
                  type="button"\r
                  onClick={() => skip(10)}\r
                  className="flex h-16 flex-1 items-center justify-center rounded-xl bg-white/10 text-xs font-semibold text-slate-100 hover:bg-white/20"\r
                >\r
                  +10초\r
                </button>\r
              </div>\r
              <div className="flex items-center gap-2 border-t border-white/10 pt-1.5">\r
                <button\r
                  type="button"\r
                  aria-label="구석 작은 재생 버튼"\r
                  aria-pressed={playing}\r
                  onClick={toggleFromCorner}\r
                  className="grid size-5 shrink-0 place-items-center rounded bg-white/15 text-white hover:bg-white/30"\r
                >\r
                  {playing ? (\r
                    <svg\r
                      viewBox="0 0 20 20"\r
                      fill="currentColor"\r
                      aria-hidden="true"\r
                      className="size-3"\r
                    >\r
                      <path d="M5.5 4h3v12h-3V4Zm6 0h3v12h-3V4Z" />\r
                    </svg>\r
                  ) : (\r
                    <svg\r
                      viewBox="0 0 20 20"\r
                      fill="currentColor"\r
                      aria-hidden="true"\r
                      className="size-3"\r
                    >\r
                      <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />\r
                    </svg>\r
                  )}\r
                </button>\r
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">\r
                  <span\r
                    className="block h-full rounded-full bg-red-500"\r
                    style={{ width: \`\${progress}%\` }}\r
                  />\r
                </span>\r
                <span className="text-[10px] text-slate-400">구석</span>\r
              </div>\r
            </div>\r
          </div>\r
        ) : mode === "a" ? (\r
          <div className="relative h-40">\r
            <a href="#pay" className="absolute top-0 right-0 text-[11px] text-blue-700 underline">\r
              결제하기\r
            </a>\r
            <p className="pt-8 text-sm">린넨 셔츠 39,000원</p>\r
          </div>\r
        ) : (\r
          <div className="relative h-40">\r
            <p className="text-sm">린넨 셔츠 39,000원</p>\r
            <button\r
              type="button"\r
              className="absolute inset-x-0 bottom-0 h-12 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"\r
            >\r
              결제하기\r
            </button>\r
          </div>\r
        )}\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {statusText}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};