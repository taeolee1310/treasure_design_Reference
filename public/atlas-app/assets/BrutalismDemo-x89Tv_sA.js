var e=`import { useState } from "react";\r
\r
/** The same playlist card as every design style entry, drawn as 브루털리즘. */\r
export function BrutalismDemo() {\r
  const [playing, setPlaying] = useState(false);\r
  const [repeat, setRepeat] = useState(true);\r
  return (\r
    <section\r
      aria-label="브루털리즘 스타일"\r
      className="grid h-72 w-80 place-items-center rounded-3xl p-6 bg-white"\r
    >\r
      <div className="w-full border border-black bg-white p-3 font-mono">\r
        <div className="relative flex items-center gap-4">\r
          <span className="grid size-16 place-items-center border border-black bg-white font-mono text-3xl text-black">\r
            ♪\r
          </span>\r
          <div>\r
            <h3 className="text-lg font-bold font-serif text-2xl font-normal text-black underline">\r
              오늘의 플레이리스트\r
            </h3>\r
            <p className="text-sm text-black">잔잔한 아침 음악 · 12곡</p>\r
          </div>\r
        </div>\r
        <div className="relative mt-5 flex items-center justify-between gap-3">\r
          <button\r
            type="button"\r
            aria-pressed={playing}\r
            onClick={() => setPlaying((value) => !value)}\r
            className="border-2 border-black bg-yellow-300 px-3 py-1 font-mono text-sm text-black aria-pressed:bg-black aria-pressed:text-yellow-300"\r
          >\r
            {playing ? "일시정지" : "재생"}\r
          </button>\r
          <label className="flex cursor-pointer items-center gap-2 text-sm font-mono text-black">\r
            <input\r
              type="checkbox"\r
              role="switch"\r
              checked={repeat}\r
              onChange={(event) => setRepeat(event.currentTarget.checked)}\r
              className="peer sr-only"\r
            />\r
            <span\r
              aria-hidden="true"\r
              className="relative inline-block h-6 w-11 transition-colors motion-reduce:transition-none peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 border-2 border-black bg-white peer-checked:bg-black peer-checked:[&>span]:translate-x-5"\r
            >\r
              <span className="absolute top-1 left-1 block size-4 transition-transform motion-reduce:transition-none border-2 border-black bg-yellow-300" />\r
            </span>\r
            반복\r
          </label>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};