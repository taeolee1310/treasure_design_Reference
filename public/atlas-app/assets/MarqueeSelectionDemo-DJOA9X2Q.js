var e=`import { useState } from "react";\r
\r
import { MarqueeSelection } from "@/shared/ui/patterns/marquee-selection/MarqueeSelection";\r
\r
const PHOTOS = [\r
  { id: "cafe", label: "성수 카페.jpg", tone: "from-amber-200 to-orange-300" },\r
  { id: "forest", label: "서울숲.jpg", tone: "from-lime-200 to-emerald-400" },\r
  { id: "river", label: "한강.jpg", tone: "from-sky-200 to-blue-400" },\r
  { id: "alley", label: "골목.jpg", tone: "from-stone-200 to-stone-400" },\r
  { id: "gallery", label: "전시.jpg", tone: "from-rose-200 to-pink-400" },\r
  { id: "night", label: "야경.jpg", tone: "from-indigo-300 to-slate-700" },\r
];\r
\r
export function MarqueeSelectionDemo() {\r
  const [count, setCount] = useState(0);\r
\r
  return (\r
    <section className="w-full max-w-sm space-y-2">\r
      <h3 className="text-base font-semibold text-slate-900">파일 보관함</h3>\r
      <MarqueeSelection\r
        label="사진"\r
        items={PHOTOS.map((photo) => ({\r
          id: photo.id,\r
          label: photo.label,\r
          preview: <span className={\`block h-12 bg-linear-to-br \${photo.tone}\`} />,\r
        }))}\r
        onChange={(ids) => setCount(ids.length)}\r
      />\r
      <p role="status" className="text-sm text-slate-600">\r
        {count === 0 ? "빈 곳에서 끌어 여러 장을 고르세요" : \`사진 \${count}장 선택됨\`}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};