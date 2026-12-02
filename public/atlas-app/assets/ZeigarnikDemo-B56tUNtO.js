var e=`import { useState } from "react";\r
\r
const MODES = [\r
  ["example", "링크드인 예시"],\r
  ["a", "진행률 없음"],\r
  ["b", "남은 일 보이기"],\r
] as const;\r
\r
type Mode = (typeof MODES)[number][0];\r
\r
export function ZeigarnikDemo() {\r
  const [mode, setMode] = useState<Mode>("example");\r
  const [skillAdded, setSkillAdded] = useState(false);\r
\r
  const completedSteps = skillAdded ? 5 : 4;\r
  const statusText =\r
    mode === "a"\r
      ? "무엇이 남았는지 몰라 끝까지 하지 않아요"\r
      : mode === "b"\r
        ? "끝내지 못한 일이 보이면 마무리하고 싶어져요"\r
        : skillAdded\r
          ? "5 / 5 프로필 완성 · 비어 있던 마지막 단계를 채워 열린 과제를 마쳤어요"\r
          : "5단계 중 1단계가 비어 있어 바로 채우고 싶어져요";\r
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
              name="zeigarnik-effect-mode"\r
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
              <span className="font-semibold text-slate-700">링크드인</span>\r
              <span>공식 동작을 바탕으로 재구성한 예시</span>\r
            </div>\r
            <div className="flex h-36 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">\r
              <div>\r
                <div className="flex items-center justify-between text-xs">\r
                  <span className="font-bold text-slate-800">프로필 완성도</span>\r
                  <span className="font-semibold tabular-nums text-blue-700">\r
                    {completedSteps} / 5\r
                  </span>\r
                </div>\r
                <div\r
                  role="progressbar"\r
                  aria-label="프로필 완성도"\r
                  aria-valuenow={completedSteps}\r
                  aria-valuemin={0}\r
                  aria-valuemax={5}\r
                  className="mt-2 grid grid-cols-5 gap-1"\r
                >\r
                  {[1, 2, 3, 4, 5].map((step) => (\r
                    <span\r
                      key={step}\r
                      className={\`h-2 rounded-full \${\r
                        step <= completedSteps\r
                          ? skillAdded\r
                            ? "bg-emerald-500"\r
                            : "bg-blue-600"\r
                          : "bg-slate-200"\r
                      }\`}\r
                    />\r
                  ))}\r
                </div>\r
              </div>\r
              {!skillAdded ? (\r
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">\r
                  <div>\r
                    <p className="text-xs font-semibold text-slate-800">핵심 기술 추가</p>\r
                    <p className="text-[11px] text-slate-500">남은 한 단계를 채우세요</p>\r
                  </div>\r
                  <button\r
                    type="button"\r
                    onClick={() => setSkillAdded(true)}\r
                    className="shrink-0 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"\r
                  >\r
                    기술 추가\r
                  </button>\r
                </div>\r
              ) : (\r
                <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">\r
                  <p className="text-xs font-semibold text-emerald-800">프로필 완성</p>\r
                  <button\r
                    type="button"\r
                    onClick={() => setSkillAdded(false)}\r
                    className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"\r
                  >\r
                    되돌리기\r
                  </button>\r
                </div>\r
              )}\r
            </div>\r
          </div>\r
        ) : mode === "a" ? (\r
          <>\r
            <p className="text-base font-bold">내 프로필</p>\r
            <p className="mt-1 text-sm text-slate-500">하늘</p>\r
          </>\r
        ) : (\r
          <>\r
            <p className="text-base font-bold">내 프로필</p>\r
            <p className="mt-1 text-sm text-slate-500">하늘</p>\r
            <p className="mt-3 text-xs text-slate-700">프로필 80% 완성 · 남은 일: 사진 올리기</p>\r
            <span className="mt-1 block h-2 overflow-hidden rounded-full bg-slate-100">\r
              <span className="block h-full w-4/5 bg-emerald-500" />\r
            </span>\r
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