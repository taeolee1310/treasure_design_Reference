var e=`import { BentoGrid } from "@/shared/ui/patterns/bento-grid/BentoGrid";\r
\r
const tile = "flex size-full flex-col justify-end p-3 text-sm";\r
\r
export function BentoGridDemo() {\r
  return (\r
    <div className="w-full max-w-sm">\r
      <BentoGrid\r
        rowHeight={64}\r
        items={[\r
          {\r
            id: "sync",\r
            cols: 2,\r
            rows: 2,\r
            content: (\r
              <div className={\`\${tile} bg-slate-900 text-white\`}>\r
                <b className="text-base">어디서나 이어서</b>휴대폰에서 쓰던 글을 노트북에서\r
              </div>\r
            ),\r
          },\r
          {\r
            id: "offline",\r
            cols: 2,\r
            content: (\r
              <div className={\`\${tile} bg-amber-100 text-amber-950\`}>\r
                <b>오프라인 저장</b>\r
              </div>\r
            ),\r
          },\r
          {\r
            id: "share",\r
            content: (\r
              <div className={\`\${tile} bg-sky-100 text-sky-950\`}>\r
                <b>공유</b>\r
              </div>\r
            ),\r
          },\r
          {\r
            id: "dark",\r
            content: (\r
              <div className={\`\${tile} bg-emerald-100 text-emerald-950\`}>\r
                <b>다크 모드</b>\r
              </div>\r
            ),\r
          },\r
          {\r
            id: "search",\r
            cols: 4,\r
            content: (\r
              <div className={\`\${tile} bg-rose-100 text-rose-950\`}>\r
                <b>모든 메모를 한 번에 검색</b>\r
              </div>\r
            ),\r
          },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};