var e=`import { useState } from "react";\r
\r
import { Lightbox } from "@/shared/ui/patterns/lightbox/Lightbox";\r
\r
const PHOTOS = [\r
  { id: "river", caption: "서울 한강", tone: "from-sky-300 to-cyan-600" },\r
  { id: "forest", caption: "서울숲 길", tone: "from-emerald-300 to-green-700" },\r
  { id: "sunset", caption: "한강 노을", tone: "from-amber-300 to-rose-500" },\r
  { id: "mountain", caption: "인왕산 능선", tone: "from-lime-200 to-emerald-500" },\r
] as const;\r
\r
export function LightboxDemo() {\r
  const [index, setIndex] = useState<number | null>(null);\r
\r
  return (\r
    <div className="w-full max-w-xs">\r
      <ul className="grid grid-cols-2 gap-2">\r
        {PHOTOS.map((photo, photoIndex) => (\r
          <li key={photo.id}>\r
            <button\r
              type="button"\r
              aria-label={\`\${photo.caption} 크게 보기\`}\r
              onClick={() => setIndex(photoIndex)}\r
              className={\`block aspect-[4/3] w-full rounded-lg bg-gradient-to-br \${photo.tone} hover:opacity-90 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none\`}\r
            />\r
          </li>\r
        ))}\r
      </ul>\r
      <Lightbox\r
        index={index}\r
        onIndexChange={setIndex}\r
        closeLabel="닫기"\r
        prevLabel="이전 사진"\r
        nextLabel="다음 사진"\r
        counter={(current, total) => \`\${current + 1} / \${total}\`}\r
        items={PHOTOS.map((photo) => ({\r
          id: photo.id,\r
          caption: photo.caption,\r
          content: <div className={\`size-full bg-gradient-to-br \${photo.tone}\`} />,\r
        }))}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};