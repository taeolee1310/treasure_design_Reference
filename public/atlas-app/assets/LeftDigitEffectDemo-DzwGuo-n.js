var e=`import { useState } from "react";\r
\r
import { ExampleCompareTabs } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function IkeaExample() {\r
  const [charm, setCharm] = useState(true);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">이케아</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-amber-300/90 p-3 text-slate-950">\r
          <div>\r
            <p className="text-xs font-black">LACK 보조 테이블</p>\r
            <p className="mt-1 text-2xl font-black tabular-nums">\r
              <span className="rounded bg-slate-950 px-1 text-amber-300">{charm ? "9" : "10"}</span>\r
              {charm ? ",900원" : ",000원"}\r
            </p>\r
            <p className="text-[11px] font-medium text-slate-800">\r
              실제 차이는 100원 · 앞자리 {charm ? "9천 원대" : "1만 원대"}\r
            </p>\r
          </div>\r
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">\r
            <button\r
              type="button"\r
              aria-pressed={!charm}\r
              onClick={() => setCharm(false)}\r
              className={\`cursor-pointer rounded-md py-1 font-bold \${\r
                !charm ? "bg-slate-950 text-white" : "bg-white/80 text-slate-800"\r
              }\`}\r
            >\r
              10,000원\r
            </button>\r
            <button\r
              type="button"\r
              aria-pressed={charm}\r
              onClick={() => setCharm(true)}\r
              className={\`cursor-pointer rounded-md py-1 font-bold \${\r
                charm ? "bg-slate-950 text-white" : "bg-white/80 text-slate-800"\r
              }\`}\r
            >\r
              9,900원\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {charm\r
          ? "100원 차이인데도 앞자리가 9로 시작해 만 원 아래 가격대로 느껴져요"\r
          : "앞자리가 10으로 올라가면 같은 100원 차이도 한 단계 비싸게 느껴져요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
function DigitCompare() {\r
  const [different, setDifferent] = useState(false);\r
  const before = different ? "5,900원" : "5,800원";\r
  const after = different ? "6,000원" : "5,900원";\r
  return (\r
    <div className="grid w-full max-w-xs gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-800">\r
      <label className="flex items-center gap-2 text-sm">\r
        <input\r
          type="checkbox"\r
          checked={different}\r
          onChange={(event) => setDifferent(event.currentTarget.checked)}\r
        />\r
        첫 자리 바꾸기\r
      </label>\r
      <div role="status">\r
        <p className="flex flex-wrap items-center gap-2 text-xl tabular-nums">\r
          <span>\r
            <b className="text-blue-800">{before[0]}</b>\r
            {before.slice(1)}\r
          </span>\r
          <span aria-hidden="true">→</span>\r
          <span>\r
            <b className="text-blue-800">{after[0]}</b>\r
            {after.slice(1)}\r
          </span>\r
        </p>\r
        <p className="mt-1 text-sm">\r
          가격 차이 100원 · {different ? "첫 자리가 달라요" : "첫 자리가 같아요"}\r
        </p>\r
      </div>\r
    </div>\r
  );\r
}\r
\r
export function LeftDigitEffectDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="left-digit-effect"\r
      serviceLabel="이케아 예시"\r
      serviceDemo={<IkeaExample />}\r
      compareDemo={<DigitCompare />}\r
    />\r
  );\r
}\r
`;export{e as default};