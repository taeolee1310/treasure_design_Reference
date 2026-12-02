var e=`import { useState } from "react";\r
\r
import { Stories } from "@/shared/ui/patterns/stories/Stories";\r
\r
const STORIES = [\r
  {\r
    id: "1",\r
    label: "오늘의 메뉴",\r
    text: "오늘의 메뉴는 버섯 리조또",\r
    tone: "from-amber-400 to-orange-600",\r
  },\r
  {\r
    id: "2",\r
    label: "새 원두",\r
    text: "에티오피아 원두가 들어왔어요",\r
    tone: "from-emerald-500 to-teal-700",\r
  },\r
  {\r
    id: "3",\r
    label: "영업 시간",\r
    text: "이번 주는 저녁 9시까지 열어요",\r
    tone: "from-indigo-500 to-violet-700",\r
  },\r
] as const;\r
\r
export function StoriesDemo() {\r
  const [open, setOpen] = useState(true);\r
\r
  return (\r
    <div className="grid h-72 w-44 place-items-center overflow-hidden rounded-3xl border-4 border-slate-900 bg-white">\r
      {open ? (\r
        <Stories\r
          label="카페 소식"\r
          duration={4000}\r
          onClose={() => setOpen(false)}\r
          stories={STORIES.map((story) => ({\r
            id: story.id,\r
            label: story.label,\r
            content: (\r
              <div\r
                className={\`grid size-full place-items-center bg-gradient-to-br \${story.tone} px-5 pt-8 text-center text-base font-bold\`}\r
              >\r
                {story.text}\r
              </div>\r
            ),\r
          }))}\r
        />\r
      ) : (\r
        <button\r
          type="button"\r
          onClick={() => setOpen(true)}\r
          className="rounded-full border border-slate-300 px-3 py-1.5 text-xs"\r
        >\r
          다시 보기\r
        </button>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};