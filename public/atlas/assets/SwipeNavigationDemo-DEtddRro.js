var e=`import { SwipeNavigation } from "@/shared/ui/patterns/swipe-navigation/SwipeNavigation";\r
\r
const DAYS = [\r
  { id: "today", title: "오늘", weather: "맑음", temp: "18°", tone: "from-sky-200 to-amber-100" },\r
  { id: "tomorrow", title: "내일", weather: "비", temp: "14°", tone: "from-slate-300 to-sky-200" },\r
  { id: "after", title: "모레", weather: "흐림", temp: "16°", tone: "from-slate-200 to-slate-100" },\r
];\r
\r
export function SwipeNavigationDemo() {\r
  return (\r
    <div className="w-full max-w-xs">\r
      <SwipeNavigation\r
        label="날씨"\r
        prevLabel="이전"\r
        nextLabel="다음"\r
        pages={DAYS.map((day) => ({\r
          id: day.id,\r
          title: day.title,\r
          content: (\r
            <div\r
              className={\`grid h-40 place-content-center bg-gradient-to-b text-center \${day.tone}\`}\r
            >\r
              <p className="text-4xl font-semibold text-slate-900">{day.temp}</p>\r
              <p className="text-sm text-slate-700">{day.weather}</p>\r
            </div>\r
          ),\r
        }))}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};