var e=`import { useState } from "react";\r
\r
/** The same playlist card as every design style entry, drawn as 리퀴드 글래스. */\r
export function LiquidGlassDemo() {\r
  const [playing, setPlaying] = useState(false);\r
  const [repeat, setRepeat] = useState(true);\r
  return (\r
    <section\r
      aria-label="리퀴드 글래스 스타일"\r
      className="grid h-72 w-80 place-items-center rounded-3xl p-6 relative overflow-hidden bg-[conic-gradient(at_30%_40%,#f97316,#ec4899,#8b5cf6,#06b6d4,#84cc16,#f97316)]"\r
    >\r
      <span aria-hidden="true" className="absolute inset-x-0 top-1/3 h-10 bg-white/60 blur-xl" />\r
      <div className="w-full relative overflow-hidden rounded-[28px] border border-white/60 bg-white/10 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(255,255,255,0.35),0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-[6px] backdrop-saturate-[1.8]">\r
        <span\r
          aria-hidden="true"\r
          className="pointer-events-none absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/50 via-transparent to-white/10"\r
        />\r
        <div className="relative flex items-center gap-4">\r
          <span className="grid size-16 place-items-center rounded-[22px] border border-white/70 bg-white/25 text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)] backdrop-blur">\r
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8">\r
              <path\r
                d="M9 18V6l10-2v12"\r
                fill="none"\r
                stroke="currentColor"\r
                strokeWidth="2"\r
                strokeLinecap="round"\r
                strokeLinejoin="round"\r
              />\r
              <circle cx="7" cy="18" r="2.5" fill="currentColor" />\r
              <circle cx="17" cy="16" r="2.5" fill="currentColor" />\r
            </svg>\r
          </span>\r
          <div>\r
            <h3 className="text-lg font-bold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">\r
              오늘의 플레이리스트\r
            </h3>\r
            <p className="text-sm text-white/90 [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">\r
              잔잔한 아침 음악 · 12곡\r
            </p>\r
          </div>\r
        </div>\r
        <div className="relative mt-5 flex items-center justify-between gap-3">\r
          <button\r
            type="button"\r
            aria-pressed={playing}\r
            onClick={() => setPlaying((value) => !value)}\r
            className="rounded-full border border-white/70 bg-white/25 px-4 py-2 text-sm font-semibold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur [text-shadow:0_1px_2px_rgba(0,0,0,0.3)] aria-pressed:bg-white/45"\r
          >\r
            {playing ? "일시정지" : "재생"}\r
          </button>\r
          <label className="flex cursor-pointer items-center gap-2 text-sm text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">\r
            <input\r
              type="checkbox"\r
              role="switch"\r
              checked={repeat}\r
              onChange={(event) => setRepeat(event.currentTarget.checked)}\r
              className="peer sr-only"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="relative inline-block h-6 w-11 transition-colors motion-reduce:transition-none peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 rounded-full border border-white/70 bg-white/20 peer-checked:bg-white/55 peer-checked:[&>span]:translate-x-5"\r
            >\r
              <span className="absolute top-1 left-1 block size-4 transition-transform motion-reduce:transition-none rounded-full bg-white shadow" />\r
            </span>\r
            반복\r
          </label>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};