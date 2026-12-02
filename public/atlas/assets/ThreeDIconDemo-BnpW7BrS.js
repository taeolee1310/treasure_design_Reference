var e=`import { useState } from "react";\r
\r
/** The same playlist card as every design style entry, drawn as 3D 아이콘. */\r
export function ThreeDIconDemo() {\r
  const [playing, setPlaying] = useState(false);\r
  const [repeat, setRepeat] = useState(true);\r
  return (\r
    <section\r
      aria-label="3D 아이콘 스타일"\r
      className="grid h-72 w-80 place-items-center rounded-3xl p-6 bg-gradient-to-b from-orange-50 to-rose-100"\r
    >\r
      <div className="w-full rounded-2xl bg-white p-5 shadow-sm">\r
        <div className="relative flex items-center gap-4">\r
          <span className="relative grid size-16 place-items-center rounded-[28%] bg-gradient-to-br from-orange-300 via-orange-500 to-rose-600 text-white shadow-[inset_-6px_-8px_12px_rgba(0,0,0,0.25),inset_6px_6px_10px_rgba(255,255,255,0.5),0_12px_20px_rgba(225,29,72,0.35)]">\r
            <span className="absolute top-1.5 left-2.5 h-3 w-7 rounded-full bg-white/50 blur-[2px]" />\r
            <span className="relative drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]">\r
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
          </span>\r
          <div>\r
            <h3 className="text-lg font-bold text-slate-900">오늘의 플레이리스트</h3>\r
            <p className="text-sm text-slate-500">잔잔한 아침 음악 · 12곡</p>\r
          </div>\r
        </div>\r
        <div className="relative mt-5 flex items-center justify-between gap-3">\r
          <button\r
            type="button"\r
            aria-pressed={playing}\r
            onClick={() => setPlaying((value) => !value)}\r
            className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-bold text-white aria-pressed:bg-rose-700"\r
          >\r
            {playing ? "일시정지" : "재생"}\r
          </button>\r
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">\r
            <input\r
              type="checkbox"\r
              role="switch"\r
              checked={repeat}\r
              onChange={(event) => setRepeat(event.currentTarget.checked)}\r
              className="peer sr-only"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="relative inline-block h-6 w-11 transition-colors motion-reduce:transition-none peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 rounded-full bg-slate-300 peer-checked:bg-rose-500 peer-checked:[&>span]:translate-x-5"\r
            >\r
              <span className="absolute top-1 left-1 block size-4 transition-transform motion-reduce:transition-none rounded-full bg-white" />\r
            </span>\r
            반복\r
          </label>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};