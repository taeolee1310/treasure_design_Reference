var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["example", "듀오링고 예시"],\r
  ["a", "밋밋한 끝"],\r
  ["b", "좋은 끝"],\r
] as const;\r
\r
type Mode = (typeof MODES)[number][0];\r
\r
export function PeakEndDemo() {\r
  const [mode, setMode] = useState<Mode>("example");\r
  const [completed, setCompleted] = useState(false);\r
\r
  const statusText =\r
    mode === "a"\r
      ? "배송은 잘 됐지만 끝이 밋밋해 기억에 남지 않아요"\r
      : mode === "b"\r
        ? "마지막 순간을 챙기면 전체 경험이 좋게 기억돼요"\r
        : completed\r
          ? "레슨 완료 · 획득 XP와 연속 학습 축하로 끝 순간을 강하게 남겨요"\r
          : "마지막 문제를 제출해 레슨 완료 축하 화면을 확인해 보세요";\r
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
              name="peak-end-rule-mode"\r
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
              <span className="font-semibold text-slate-700">듀오링고</span>\r
              <span>공식 동작을 바탕으로 재구성한 예시</span>\r
            </div>\r
            {!completed ? (\r
              <div className="flex h-36 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">\r
                <div className="flex items-center gap-2">\r
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">\r
                    <span className="block h-full w-11/12 rounded-full bg-emerald-500" />\r
                  </span>\r
                  <span className="text-[11px] font-medium text-slate-500">마지막 문제</span>\r
                </div>\r
                <div>\r
                  <p className="text-xs text-slate-500">‘고마워요’를 영어로?</p>\r
                  <p className="mt-1 rounded-lg border border-emerald-500 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900">\r
                    Thank you\r
                  </p>\r
                </div>\r
                <button\r
                  type="button"\r
                  onClick={() => setCompleted(true)}\r
                  className="w-full rounded-xl bg-emerald-500 py-2 text-xs font-bold text-white hover:bg-emerald-600"\r
                >\r
                  제출\r
                </button>\r
              </div>\r
            ) : (\r
              <div className="flex h-36 flex-col items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-center">\r
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">\r
                  레슨 완료!\r
                </span>\r
                <div className="flex gap-2 text-xs font-bold">\r
                  <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-amber-800">+20 XP</span>\r
                  <span className="rounded-lg bg-white px-2.5 py-1 text-emerald-700">\r
                    7일 연속 학습\r
                  </span>\r
                </div>\r
                <button\r
                  type="button"\r
                  onClick={() => setCompleted(false)}\r
                  className="rounded-lg border border-emerald-300 bg-white px-3 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"\r
                >\r
                  다시 풀기\r
                </button>\r
              </div>\r
            )}\r
          </div>\r
        ) : mode === "a" ? (\r
          <>\r
            <p className="text-base font-bold">배송 완료</p>\r
            <p className="mt-1 text-sm text-slate-500">주문 #2481</p>\r
          </>\r
        ) : (\r
          <>\r
            <p className="text-base font-bold">배송 완료</p>\r
            <span className="mt-2 block h-16 rounded-lg bg-linear-to-br from-amber-100 to-amber-300" />\r
            <p className="mt-2 text-sm">문 앞에 두었어요. 맛있게 드세요</p>\r
            <p className="text-xs text-slate-500">도착 사진을 함께 보내 드렸어요</p>\r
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