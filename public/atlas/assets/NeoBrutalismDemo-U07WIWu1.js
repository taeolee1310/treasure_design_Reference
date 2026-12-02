var e=`import { useState } from "react";\r
\r
/** The same playlist card as every design style entry, drawn as 네오 브루털리즘. */\r
export function NeoBrutalismDemo() {\r
  const [playing, setPlaying] = useState(false);\r
  const [repeat, setRepeat] = useState(true);\r
  return (\r
    <section\r
      aria-label="네오 브루털리즘 스타일"\r
      className="grid h-72 w-80 place-items-center rounded-3xl p-6 bg-amber-200"\r
    >\r
      <div className="w-full rounded-lg border-[3px] border-black bg-white p-5 shadow-[6px_6px_0_#000]">\r
        <div className="relative flex items-center gap-4">\r
          <span className="grid size-16 place-items-center rounded-md border-[3px] border-black bg-lime-300 text-black">\r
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
            <h3 className="text-lg font-bold font-black text-black">오늘의 플레이리스트</h3>\r
            <p className="text-sm font-semibold text-black">잔잔한 아침 음악 · 12곡</p>\r
          </div>\r
        </div>\r
        <div className="relative mt-5 flex items-center justify-between gap-3">\r
          <button\r
            type="button"\r
            aria-pressed={playing}\r
            onClick={() => setPlaying((value) => !value)}\r
            className="rounded-md border-[3px] border-black bg-pink-400 px-4 py-2 text-sm font-black text-black shadow-[4px_4px_0_#000] transition-transform motion-reduce:transition-none aria-pressed:translate-x-1 aria-pressed:translate-y-1 aria-pressed:shadow-none"\r
          >\r
            {playing ? "일시정지" : "재생"}\r
          </button>\r
          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-black">\r
            <input\r
              type="checkbox"\r
              role="switch"\r
              checked={repeat}\r
              onChange={(event) => setRepeat(event.currentTarget.checked)}\r
              className="peer sr-only"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="relative inline-block h-6 w-11 transition-colors motion-reduce:transition-none peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 rounded-full border-[3px] border-black bg-white peer-checked:bg-lime-300 peer-checked:[&>span]:translate-x-5"\r
            >\r
              <span className="absolute top-1 left-1 block size-4 transition-transform motion-reduce:transition-none rounded-full border-2 border-black bg-black" />\r
            </span>\r
            반복\r
          </label>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};