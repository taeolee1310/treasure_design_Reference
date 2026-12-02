var e=`import { useState } from "react";\r
\r
import { Card } from "@/shared/ui/patterns/card/Card";\r
\r
const ARTICLES = [\r
  {\r
    href: "#colors",\r
    title: "색 정리부터 시작하기",\r
    summary: "작은 팀이 디자인 시스템을 만들 때 가장 먼저 할 일",\r
    meta: "가이드 · 5분",\r
    tone: "from-amber-200 to-rose-300",\r
  },\r
  {\r
    href: "#forms",\r
    title: "폼 오류 문구 쓰는 법",\r
    summary: "무엇이 틀렸고 어떻게 고치는지 한 문장으로 알려 주기",\r
    meta: "글쓰기 · 3분",\r
    tone: "from-sky-200 to-indigo-300",\r
  },\r
] as const;\r
\r
export function CardDemo() {\r
  const [saved, setSaved] = useState<readonly string[]>([]);\r
  const [opened, setOpened] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-3">\r
      <div className="grid grid-cols-2 gap-3">\r
        {ARTICLES.map((article) => {\r
          const isSaved = saved.includes(article.href);\r
          return (\r
            <Card\r
              key={article.href}\r
              href={article.href}\r
              title={article.title}\r
              summary={article.summary}\r
              meta={article.meta}\r
              media={<div className={\`size-full bg-gradient-to-br \${article.tone}\`} />}\r
              onOpen={() => setOpened(article.title)}\r
              action={\r
                <button\r
                  type="button"\r
                  aria-pressed={isSaved}\r
                  aria-label={\`\${article.title} 저장\`}\r
                  onClick={() =>\r
                    setSaved((current) =>\r
                      isSaved\r
                        ? current.filter((href) => href !== article.href)\r
                        : [...current, article.href],\r
                    )\r
                  }\r
                  className="grid size-7 place-items-center rounded-full bg-white/90 text-slate-600 shadow-sm aria-pressed:text-amber-500"\r
                >\r
                  <svg\r
                    viewBox="0 0 20 20"\r
                    fill={isSaved ? "currentColor" : "none"}\r
                    stroke="currentColor"\r
                    strokeWidth="1.7"\r
                    aria-hidden="true"\r
                    className="size-4"\r
                  >\r
                    <path d="M5 3h10v14l-5-3.5L5 17Z" />\r
                  </svg>\r
                </button>\r
              }\r
            />\r
          );\r
        })}\r
      </div>\r
      <p role="status" className="min-h-4 text-center text-xs text-slate-600">\r
        {opened ? \`‘\${opened}’ 글을 열었어요\` : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};