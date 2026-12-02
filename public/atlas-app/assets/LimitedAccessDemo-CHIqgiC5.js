var e=`import { useState } from "react";\r
import { LimitedAccess } from "@/shared/ui/patterns/limited-access/LimitedAccess";\r
\r
const PHOTOS = [\r
  { id: "a", tone: "bg-sky-200" },\r
  { id: "b", tone: "bg-amber-200" },\r
  { id: "c", tone: "bg-rose-200" },\r
  { id: "d", tone: "bg-emerald-200" },\r
  { id: "e", tone: "bg-violet-200" },\r
  { id: "f", tone: "bg-orange-200" },\r
];\r
\r
export function LimitedAccessDemo() {\r
  const [allowed, setAllowed] = useState<ReadonlySet<string>>(new Set(["a", "b", "c"]));\r
  const [picking, setPicking] = useState(false);\r
\r
  function toggle(id: string) {\r
    setAllowed((current) => {\r
      const next = new Set(current);\r
      if (next.has(id)) next.delete(id);\r
      else next.add(id);\r
      return next;\r
    });\r
  }\r
\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-4">\r
      <h3 className="mb-2 text-base font-bold text-slate-900">사진 고르기</h3>\r
      {picking ? (\r
        <fieldset className="grid gap-2">\r
          <legend className="mb-1 text-xs text-slate-600">이 앱에서 쓸 사진</legend>\r
          <div className="grid grid-cols-3 gap-1">\r
            {PHOTOS.map((photo, index) => (\r
              <label\r
                key={photo.id}\r
                className={\`relative h-16 cursor-pointer rounded-md \${photo.tone} has-checked:ring-2 has-checked:ring-blue-600\`}\r
              >\r
                <input\r
                  type="checkbox"\r
                  aria-label={\`사진 \${index + 1}\`}\r
                  checked={allowed.has(photo.id)}\r
                  onChange={() => toggle(photo.id)}\r
                  className="absolute top-1 right-1"\r
                />\r
              </label>\r
            ))}\r
          </div>\r
          <button\r
            type="button"\r
            onClick={() => setPicking(false)}\r
            className="rounded-lg bg-slate-900 py-1.5 text-sm font-semibold text-white"\r
          >\r
            완료\r
          </button>\r
        </fieldset>\r
      ) : (\r
        <LimitedAccess\r
          summary={\`사진 \${allowed.size}장만 볼 수 있어요\`}\r
          manageLabel="선택 변경"\r
          onManage={() => setPicking(true)}\r
        >\r
          <ul className="grid grid-cols-3 gap-1">\r
            {PHOTOS.filter((photo) => allowed.has(photo.id)).map((photo, index) => (\r
              <li key={photo.id}>\r
                <button\r
                  type="button"\r
                  aria-label={\`사진 \${index + 1} 첨부\`}\r
                  className={\`block h-16 w-full rounded-md \${photo.tone}\`}\r
                />\r
              </li>\r
            ))}\r
          </ul>\r
        </LimitedAccess>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};