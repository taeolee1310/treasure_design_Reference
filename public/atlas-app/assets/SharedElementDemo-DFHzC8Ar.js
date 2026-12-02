var e=`import { useState } from "react";\r
import {\r
  SharedElement,\r
  withViewTransition,\r
} from "@/shared/ui/patterns/shared-element-transition/SharedElement";\r
\r
const PHOTOS = [\r
  { id: "seoul", title: "서울", tone: "from-emerald-300 to-sky-400" },\r
  { id: "busan", title: "부산", tone: "from-sky-300 to-indigo-400" },\r
  { id: "gangneung", title: "강릉", tone: "from-amber-200 to-rose-300" },\r
];\r
\r
export function SharedElementDemo() {\r
  const [openId, setOpenId] = useState<string | null>(null);\r
  const [lastId, setLastId] = useState<string | null>(null);\r
  const photo = PHOTOS.find((item) => item.id === openId);\r
\r
  return (\r
    <section className="h-72 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white p-3">\r
      {photo ? (\r
        <div>\r
          <SharedElement\r
            name={\`photo-\${photo.id}\`}\r
            className={\`h-40 rounded-xl bg-gradient-to-br \${photo.tone}\`}\r
          >\r
            {null}\r
          </SharedElement>\r
          <div className="mt-3 flex items-center justify-between">\r
            <h3 className="text-base font-semibold text-slate-900">{photo.title}</h3>\r
            <button\r
              type="button"\r
              autoFocus\r
              onClick={() => withViewTransition(() => setOpenId(null))}\r
              className="rounded-lg border border-slate-200 px-3 py-1 text-sm"\r
            >\r
              닫기\r
            </button>\r
          </div>\r
        </div>\r
      ) : (\r
        <>\r
          <h3 className="mb-2 text-sm font-semibold text-slate-900">여행 사진</h3>\r
          <ul className="grid grid-cols-3 gap-2">\r
            {PHOTOS.map((item) => (\r
              <li key={item.id}>\r
                <button\r
                  type="button"\r
                  autoFocus={lastId === item.id}\r
                  onClick={() =>\r
                    withViewTransition(() => {\r
                      setLastId(item.id);\r
                      setOpenId(item.id);\r
                    })\r
                  }\r
                  className="block w-full text-left text-xs text-slate-700"\r
                >\r
                  <SharedElement\r
                    name={\`photo-\${item.id}\`}\r
                    className={\`mb-1 h-16 rounded-lg bg-gradient-to-br \${item.tone}\`}\r
                  >\r
                    {null}\r
                  </SharedElement>\r
                  {item.title}\r
                </button>\r
              </li>\r
            ))}\r
          </ul>\r
        </>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};