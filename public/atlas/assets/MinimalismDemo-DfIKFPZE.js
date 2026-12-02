var e=`import { useState } from "react";\r
\r
/** The same playlist card as every design style entry, drawn as 미니멀리즘. */\r
export function MinimalismDemo() {\r
  const [playing, setPlaying] = useState(false);\r
  const [repeat, setRepeat] = useState(true);\r
  return (\r
    <section\r
      aria-label="미니멀리즘 스타일"\r
      className="grid h-72 w-80 place-items-center rounded-3xl p-6 bg-white"\r
    >\r
      <div className="w-full p-6">\r
        <div className="relative flex items-center gap-4">\r
          <span className="grid size-16 place-items-center rounded-full border border-slate-300 text-slate-400">\r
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
            <h3 className="text-lg font-bold font-light tracking-tight text-slate-900">\r
              오늘의 플레이리스트\r
            </h3>\r
            <p className="text-sm text-xs tracking-[0.2em] text-slate-400 uppercase">\r
              잔잔한 아침 음악 · 12곡\r
            </p>\r
          </div>\r
        </div>\r
        <div className="relative mt-5 flex items-center justify-between gap-3">\r
          <button\r
            type="button"\r
            aria-pressed={playing}\r
            onClick={() => setPlaying((value) => !value)}\r
            className="border-b border-slate-900 pb-0.5 text-sm text-slate-900 aria-pressed:border-slate-400 aria-pressed:text-slate-500"\r
          >\r
            {playing ? "일시정지" : "재생"}\r
          </button>\r
          <label className="flex cursor-pointer items-center gap-2 text-sm text-xs text-slate-500">\r
            <input\r
              type="checkbox"\r
              role="switch"\r
              checked={repeat}\r
              onChange={(event) => setRepeat(event.currentTarget.checked)}\r
              className="peer sr-only"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="relative inline-block h-6 w-11 transition-colors motion-reduce:transition-none peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 rounded-full border border-slate-300 bg-white peer-checked:border-slate-900 peer-checked:[&>span]:translate-x-5"\r
            >\r
              <span className="absolute top-1 left-1 block size-4 transition-transform motion-reduce:transition-none rounded-full bg-slate-300 peer-checked:bg-slate-900" />\r
            </span>\r
            반복\r
          </label>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};