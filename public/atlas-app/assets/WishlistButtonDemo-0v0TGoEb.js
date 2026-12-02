var e=`import { useState } from "react";\r
import { WishlistButton } from "@/shared/ui/patterns/wishlist-bookmark/WishlistButton";\r
\r
const ITEMS = [\r
  { id: "shirt", name: "린넨 셔츠", price: "39,000원", tone: "from-sky-100 to-sky-200" },\r
  { id: "bag", name: "캔버스 백", price: "29,000원", tone: "from-amber-100 to-amber-200" },\r
];\r
\r
export function WishlistButtonDemo() {\r
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set(["bag"]));\r
  const [message, setMessage] = useState("");\r
\r
  function toggle(id: string, name: string, on: boolean) {\r
    setSaved((current) => {\r
      const next = new Set(current);\r
      if (on) next.add(id);\r
      else next.delete(id);\r
      return next;\r
    });\r
    setMessage(on ? \`찜 목록에 담았어요: \${name}\` : \`찜 목록에서 뺐어요: \${name}\`);\r
  }\r
\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-4">\r
      <header className="mb-3 flex items-center justify-between">\r
        <h3 className="text-sm font-bold text-slate-900">신상품</h3>\r
        <span className="text-xs text-slate-700 tabular-nums">찜 {saved.size}</span>\r
      </header>\r
      <ul className="grid grid-cols-2 gap-2">\r
        {ITEMS.map((item) => (\r
          <li key={item.id} className="relative">\r
            <span className={\`block h-28 rounded-xl bg-gradient-to-br \${item.tone}\`} />\r
            <span className="absolute top-2 right-2">\r
              <WishlistButton\r
                saved={saved.has(item.id)}\r
                itemName={item.name}\r
                onToggle={(on) => toggle(item.id, item.name, on)}\r
                addLabel="찜하기"\r
                removeLabel="찜 해제"\r
              />\r
            </span>\r
            <p className="mt-1 text-xs text-slate-800">{item.name}</p>\r
            <p className="text-xs font-semibold text-slate-900">{item.price}</p>\r
          </li>\r
        ))}\r
      </ul>\r
      <p role="status" className="mt-2 h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};