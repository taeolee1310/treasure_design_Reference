var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function NikeRunExample() {\r
  const [km, setKm] = useState(8);\r
  const remaining = Math.max(0, 10 - km);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">나이키 런 클럽</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl bg-slate-950 p-3 text-white">\r
          <div>\r
            <div className="flex items-baseline justify-between text-xs">\r
              <span className="font-bold">이번 주 목표 10km</span>\r
              <span className="font-bold text-lime-300 tabular-nums">{km} / 10km</span>\r
            </div>\r
            <div\r
              role="progressbar"\r
              aria-label="주간 러닝 목표"\r
              aria-valuenow={km}\r
              aria-valuemin={0}\r
              aria-valuemax={10}\r
              className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"\r
            >\r
              <span\r
                className="block h-full rounded-full bg-lime-400 transition-[width]"\r
                style={{ width: \`\${(km / 10) * 100}%\` }}\r
              />\r
            </div>\r
            <p className="mt-1.5 text-[11px] text-slate-300">\r
              {remaining > 0 ? \`\${remaining}km만 더 달리면 목표 달성\` : "이번 주 10km 목표 달성!"}\r
            </p>\r
          </div>\r
          <div className="flex gap-1.5">\r
            <button\r
              type="button"\r
              disabled={remaining === 0}\r
              onClick={() => setKm((current) => Math.min(10, current + 1))}\r
              className="flex-1 cursor-pointer rounded-lg bg-lime-400 py-1.5 text-xs font-bold text-slate-950 hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-slate-400"\r
            >\r
              1km 달리기 기록\r
            </button>\r
            {km !== 8 ? (\r
              <button\r
                type="button"\r
                onClick={() => setKm(8)}\r
                className="cursor-pointer rounded-lg bg-white/15 px-2.5 py-1.5 text-xs text-white hover:bg-white/25"\r
              >\r
                초기화\r
              </button>\r
            ) : null}\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {remaining > 0\r
          ? \`목표까지 \${remaining}km만 남았다고 보이면 마지막 구간을 채우고 싶어져요\`\r
          : "목표를 끝까지 채웠어요 · 남은 거리가 줄수록 달성 의욕이 커져요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function GoalGradientDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="goal-gradient-effect"\r
      serviceLabel="나이키 런 클럽 예시"\r
      serviceDemo={<NikeRunExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "0부터 빈 쿠폰",\r
            note: "시작점이 비어 있으면 10칸이 멀게 느껴져요",\r
            content: (\r
              <DiffMark label="초기 진행감 없음">\r
                <p className="text-sm font-bold">스탬프 0 / 10</p>\r
                <p className="mt-1 text-xs text-slate-500">10잔 모으면 무료 음료</p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "이미 시작된 쿠폰",\r
            note: "초기 2칸이 채워져 보이면 목표에 더 가까워 보여 빠르게 채워요",\r
            content: (\r
              <DiffMark label="시작 진행률 표시">\r
                <p className="text-sm font-bold text-blue-800">스탬프 2 / 12 (2칸 보너스)</p>\r
                <p className="mt-1 text-xs text-slate-600">같은 10잔이지만 이미 시작된 느낌</p>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};