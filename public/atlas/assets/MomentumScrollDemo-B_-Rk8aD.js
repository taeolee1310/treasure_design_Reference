var e=`import { useState } from "react";\r
import { MomentumScroll } from "@/shared/ui/patterns/momentum-scrolling/MomentumScroll";\r
\r
const SONGS = [\r
  "봄날의 산책",\r
  "새벽 기차",\r
  "바다 냄새",\r
  "오후 세 시",\r
  "비 오는 거리",\r
  "작은 정원",\r
  "여름 밤",\r
  "푸른 언덕",\r
  "첫눈",\r
  "골목길",\r
  "달빛 산책",\r
  "기억의 방",\r
  "노을",\r
  "바람의 노래",\r
  "고요한 아침",\r
  "마지막 페이지",\r
];\r
\r
export function MomentumScrollDemo() {\r
  const [momentum, setMomentum] = useState(true);\r
  return (\r
    <section className="w-full max-w-xs">\r
      <h2 className="mb-2 text-sm font-semibold text-slate-900">재생 목록</h2>\r
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">\r
        <MomentumScroll label="재생 목록" height={220} friction={momentum ? 0.95 : 0}>\r
          <ol className="divide-y divide-slate-100 text-sm">\r
            {SONGS.map((song, index) => (\r
              <li key={song} className="flex gap-3 px-3 py-2.5">\r
                <span className="w-4 text-right text-slate-400 tabular-nums">{index + 1}</span>\r
                {song}\r
              </li>\r
            ))}\r
          </ol>\r
        </MomentumScroll>\r
      </div>\r
      <label className="mt-2 flex items-center gap-2 text-xs text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={!momentum}\r
          onChange={(event) => setMomentum(!event.currentTarget.checked)}\r
        />\r
        관성 끄기\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};