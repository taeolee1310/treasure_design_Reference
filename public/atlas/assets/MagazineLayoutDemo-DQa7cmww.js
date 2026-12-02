var e=`import { useState } from "react";\r
\r
import { MagazineLayout } from "@/shared/ui/patterns/magazine-layout/MagazineLayout";\r
\r
const block = (tone: string) => <div className={\`size-full bg-gradient-to-br \${tone}\`} />;\r
\r
export function MagazineLayoutDemo() {\r
  const [opened, setOpened] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-md space-y-2">\r
      <MagazineLayout\r
        onOpen={(story) => setOpened(story.title)}\r
        lead={{\r
          id: "lead",\r
          kicker: "커버 스토리",\r
          title: "작은 동네 책방이 살아남는 법",\r
          href: "#lead",\r
          visual: block("from-amber-200 to-rose-300"),\r
        }}\r
        stories={[\r
          {\r
            id: "a",\r
            kicker: "여행",\r
            title: "겨울 바다 걷기 좋은 곳",\r
            href: "#a",\r
            visual: block("from-sky-200 to-indigo-300"),\r
          },\r
          {\r
            id: "b",\r
            kicker: "음식",\r
            title: "집에서 굽는 바게트",\r
            href: "#b",\r
            visual: block("from-yellow-100 to-amber-300"),\r
          },\r
          {\r
            id: "c",\r
            kicker: "공간",\r
            title: "작은 방을 넓게 쓰기",\r
            href: "#c",\r
            visual: block("from-emerald-100 to-teal-300"),\r
          },\r
        ]}\r
      />\r
      <p role="status" className="min-h-4 text-center text-xs text-slate-600">\r
        {opened ? \`‘\${opened}’ 기사를 열었어요\` : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};