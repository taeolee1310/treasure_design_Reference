var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["example", "릴스 예시"],\r
  ["a", "낯선 배치"],\r
  ["b", "익숙한 배치"],\r
] as const;\r
\r
type Mode = (typeof MODES)[number][0];\r
\r
const SHORTS = [\r
  { title: "30초 파스타 레시피", channel: "@요리노트", likes: 420, comments: 34 },\r
  { title: "퇴근길 서울 노을", channel: "@서울기록", likes: 815, comments: 61 },\r
] as const;\r
\r
export function JakobsLawDemo() {\r
  const [mode, setMode] = useState<Mode>("example");\r
  const [videoIndex, setVideoIndex] = useState(0);\r
  const [likedIds, setLikedIds] = useState<readonly number[]>([]);\r
  const [commentsOpen, setCommentsOpen] = useState(false);\r
  const [lastAction, setLastAction] = useState<string | null>(null);\r
\r
  const current = SHORTS[videoIndex] ?? SHORTS[0];\r
  const isLiked = likedIds.includes(videoIndex);\r
\r
  function toggleLike() {\r
    setLikedIds((prev) =>\r
      prev.includes(videoIndex)\r
        ? prev.filter((item) => item !== videoIndex)\r
        : [...prev, videoIndex],\r
    );\r
    setLastAction(isLiked ? "좋아요 취소" : "오른쪽 버튼으로 좋아요");\r
  }\r
\r
  function nextShort() {\r
    setVideoIndex((prev) => (prev + 1) % SHORTS.length);\r
    setCommentsOpen(false);\r
    setLastAction("세로 넘기기로 다음 릴스 이동");\r
  }\r
\r
  const statusText =\r
    mode === "a"\r
      ? "장바구니와 검색 위치가 다른 서비스와 달라 헤매요"\r
      : mode === "b"\r
        ? "다른 서비스에서 익힌 자리에 둬요"\r
        : lastAction\r
          ? \`\${lastAction} · 익숙한 세로 넘기기와 오른쪽 버튼 덕분에 바로 조작해요\`\r
          : "다른 숏폼 앱과 같은 오른쪽 좋아요·댓글과 세로 넘기기를 눌러 보세요";\r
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
              name="jakobs-law-mode"\r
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
              <span className="font-semibold text-slate-700">인스타그램 릴스</span>\r
              <span>공식 동작을 바탕으로 재구성한 예시</span>\r
            </div>\r
            <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-fuchsia-950 via-slate-900 to-slate-950 p-3 pr-14 text-white">\r
              <span className="inline-flex w-fit rounded-full bg-white/15 px-2 py-0.5 text-[10px] text-slate-100">\r
                세로 넘기기 · {videoIndex + 1} / {SHORTS.length}\r
              </span>\r
              <div>\r
                <p className="text-xs font-bold">{current.title}</p>\r
                <p className="text-[11px] text-slate-300">{current.channel}</p>\r
                {commentsOpen ? (\r
                  <p className="mt-1 text-[10px] text-pink-300">댓글 {current.comments}개 열림</p>\r
                ) : null}\r
              </div>\r
              <button\r
                type="button"\r
                onClick={nextShort}\r
                className="w-fit rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"\r
              >\r
                다음 릴스\r
              </button>\r
              <div className="absolute right-2.5 bottom-3 flex flex-col items-center gap-1.5">\r
                <button\r
                  type="button"\r
                  aria-label="좋아요"\r
                  aria-pressed={isLiked}\r
                  onClick={toggleLike}\r
                  className={\`flex w-10 flex-col items-center rounded-lg py-1 text-[10px] font-semibold \${\r
                    isLiked\r
                      ? "bg-rose-500 text-white"\r
                      : "bg-white/15 text-slate-100 hover:bg-white/25"\r
                  }\`}\r
                >\r
                  <span>좋아요</span>\r
                  <span className="tabular-nums">{current.likes + (isLiked ? 1 : 0)}</span>\r
                </button>\r
                <button\r
                  type="button"\r
                  aria-label="댓글"\r
                  aria-pressed={commentsOpen}\r
                  onClick={() => {\r
                    setCommentsOpen((open) => !open);\r
                    setLastAction("오른쪽 버튼으로 댓글 확인");\r
                  }}\r
                  className={\`flex w-10 flex-col items-center rounded-lg py-1 text-[10px] font-semibold \${\r
                    commentsOpen\r
                      ? "bg-white text-slate-900"\r
                      : "bg-white/15 text-slate-100 hover:bg-white/25"\r
                  }\`}\r
                >\r
                  <span>댓글</span>\r
                  <span className="tabular-nums">{current.comments}</span>\r
                </button>\r
              </div>\r
            </div>\r
          </div>\r
        ) : mode === "a" ? (\r
          <>\r
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-sm">\r
              <span>장바구니</span>\r
              <b>동네가게</b>\r
            </div>\r
            <p className="py-6 text-center text-sm text-slate-500">오늘의 추천</p>\r
            <p className="rounded-lg bg-slate-100 py-2 text-center text-sm">검색</p>\r
          </>\r
        ) : (\r
          <>\r
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2 text-sm">\r
              <b>동네가게</b>\r
              <span className="flex-1 rounded-lg bg-slate-100 px-2 py-1 text-slate-500">검색</span>\r
              <span>장바구니</span>\r
            </div>\r
            <p className="py-6 text-center text-sm text-slate-500">오늘의 추천</p>\r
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