var e=`import { Citation, CitationList } from "@/shared/ui/patterns/citation/Citation";\r
\r
const SOURCES = [\r
  {\r
    title: "서울숲 주말 행사",\r
    site: "서울숲 공원",\r
    url: "https://example.com/seoul-forest/events",\r
  },\r
  { title: "주차 안내", site: "서울숲 공원", url: "https://example.com/seoul-forest/parking" },\r
];\r
\r
export function CitationDemo() {\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <p className="text-sm leading-relaxed text-slate-900">\r
        서울숲은 매주 토요일 아침에 플리마켓이 열려요\r
        <Citation index={1} source={SOURCES[0]!} openLabel="원문 열기" />. 주차는 공원 남쪽이 가장\r
        넓어요\r
        <Citation index={2} source={SOURCES[1]!} openLabel="원문 열기" />.\r
      </p>\r
      <CitationList sources={SOURCES} label="출처" />\r
    </section>\r
  );\r
}\r
`;export{e as default};