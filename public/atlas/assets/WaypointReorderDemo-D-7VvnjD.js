var e=`import { WaypointReorder } from "@/shared/ui/patterns/waypoint-reorder/WaypointReorder";\r
\r
const STOPS = [\r
  { id: "stay", name: "숙소", x: 20, y: 125 },\r
  { id: "cafe", name: "카페", x: 40, y: 40 },\r
  { id: "museum", name: "미술관", x: 110, y: 60 },\r
  { id: "dinner", name: "식당", x: 100, y: 130 },\r
];\r
\r
export function WaypointReorderDemo() {\r
  return (\r
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">\r
      <h3 className="text-base font-semibold text-slate-900">성수동 하루 일정</h3>\r
      <WaypointReorder\r
        stops={STOPS}\r
        mapSize={{ width: 130, height: 150 }}\r
        initialSelectedId="cafe"\r
        minutesBetween={(from, to) => Math.round(Math.hypot(to.x - from.x, to.y - from.y) / 6)}\r
        labels={{\r
          map: "일정 지도",\r
          list: "방문 순서",\r
          handle: (name) => \`\${name} 순서 바꾸기. 위아래 화살표로 이동\`,\r
          leg: (minutes) => \`도보 \${minutes}분\`,\r
          total: (minutes) => \`총 도보 \${minutes}분\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};