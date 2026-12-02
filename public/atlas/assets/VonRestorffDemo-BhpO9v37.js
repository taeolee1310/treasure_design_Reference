var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["example", "스포티파이 예시"],\r
  ["a", "모두 같게"],\r
  ["b", "하나만 다르게"],\r
] as const;\r
\r
type Mode = (typeof MODES)[number][0];\r
\r
const TRACKS = ["1. 새벽 커피", "2. 빗소리 로파이", "3. 조용한 서재"] as const;\r
\r
export function VonRestorffDemo() {\r
  const [mode, setMode] = useState<Mode>("example");\r
  const [playing, setPlaying] = useState(false);\r
\r
  const statusText =\r
    mode === "a"\r
      ? "세 요금제가 똑같아 보여 기억에 남지 않아요"\r
      : mode === "b"\r
        ? "하나만 다르게 하면 눈에 띄고 기억돼요"\r
        : playing\r
          ? "재생 중 · 주변을 무채색으로 낮춰 초록색 재생 버튼 하나만 바로 눈에 띄어요"\r
          : "무채색 목록 속에서 색으로 고립된 초록색 재생 버튼을 눌러 보세요";\r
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
              name="von-restorff-effect-mode"\r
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
              <span className="font-semibold text-slate-700">스포티파이</span>\r
              <span>공식 동작을 바탕으로 재구성한 예시</span>\r
            </div>\r
            <div className="flex h-36 flex-col justify-between rounded-2xl bg-slate-900 p-3 text-white">\r
              <div className="flex items-center justify-between gap-2">\r
                <div>\r
                  <p className="text-xs font-bold">집중할 때 듣는 음악</p>\r
                  <p className="text-[11px] text-slate-400">\r
                    {playing ? "재생 중 · 셔플 꺼짐" : "트랙 3곡 · 셔플"}\r
                  </p>\r
                </div>\r
                <button\r
                  type="button"\r
                  aria-label={playing ? "일시정지" : "재생"}\r
                  aria-pressed={playing}\r
                  onClick={() => setPlaying((current) => !current)}\r
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-500 text-slate-950 hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"\r
                >\r
                  {playing ? (\r
                    <svg\r
                      viewBox="0 0 20 20"\r
                      fill="currentColor"\r
                      aria-hidden="true"\r
                      className="size-4"\r
                    >\r
                      <path d="M5.5 4h3v12h-3V4Zm6 0h3v12h-3V4Z" />\r
                    </svg>\r
                  ) : (\r
                    <svg\r
                      viewBox="0 0 20 20"\r
                      fill="currentColor"\r
                      aria-hidden="true"\r
                      className="size-4"\r
                    >\r
                      <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />\r
                    </svg>\r
                  )}\r
                </button>\r
              </div>\r
              <ul className="space-y-1 text-[11px]">\r
                {TRACKS.map((track, index) => (\r
                  <li\r
                    key={track}\r
                    className={\`flex items-center justify-between rounded px-2 py-0.5 \${\r
                      playing && index === 0\r
                        ? "bg-white/10 font-semibold text-emerald-400"\r
                        : "text-slate-300"\r
                    }\`}\r
                  >\r
                    <span>{track}</span>\r
                    <span className="text-[10px] text-slate-500">\r
                      {playing && index === 0 ? "재생 중" : "3:12"}\r
                    </span>\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          </div>\r
        ) : mode === "a" ? (\r
          <div className="grid gap-2 text-sm">\r
            {["베이직 4,900원", "스탠더드 9,900원", "프리미엄 14,900원"].map((plan) => (\r
              <p key={plan} className="rounded-lg border border-slate-200 px-3 py-2">\r
                {plan}\r
              </p>\r
            ))}\r
          </div>\r
        ) : (\r
          <div className="grid gap-2 text-sm">\r
            <p className="rounded-lg border border-slate-200 px-3 py-2">베이직 4,900원</p>\r
            <p className="rounded-lg border-2 border-blue-600 bg-blue-50 px-3 py-2 font-semibold">\r
              스탠더드 9,900원 · 추천\r
            </p>\r
            <p className="rounded-lg border border-slate-200 px-3 py-2">프리미엄 14,900원</p>\r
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