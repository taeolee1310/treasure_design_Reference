var e=`import { useState } from "react";\r
\r
import { Bleed, FullBleedLayout } from "@/shared/ui/patterns/full-bleed/FullBleed";\r
\r
export function FullBleedDemo() {\r
  const [bleed, setBleed] = useState(true);\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-2">\r
      <article className="h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white py-4 text-sm leading-6 text-slate-700">\r
        <FullBleedLayout measure="15rem">\r
          <h3 className="text-base font-semibold text-slate-900">서울의 겨울</h3>\r
          <p>바람이 세지만 하늘이 가장 맑은 계절이에요.</p>\r
          <Bleed enabled={bleed}>\r
            <div\r
              aria-hidden="true"\r
              className="my-3 h-24 bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-200"\r
            />\r
          </Bleed>\r
          <p>사진은 화면 끝까지 펼치고, 글은 읽기 좋은 폭을 지켜요.</p>\r
        </FullBleedLayout>\r
      </article>\r
      <label className="flex items-center justify-end gap-2 text-xs text-slate-600">\r
        <input\r
          type="checkbox"\r
          checked={bleed}\r
          onChange={(event) => setBleed(event.target.checked)}\r
        />\r
        사진 끝까지 펼치기\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};