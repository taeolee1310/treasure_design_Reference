var e=`import { ChoroplethMap } from "@/shared/ui/patterns/choropleth-map/ChoroplethMap";\r
\r
// Seoul's 25 districts as tiles placed roughly where they are: [name, column, row, orders].\r
const DISTRICTS = [\r
  ["은평구", 2, 0, 31],\r
  ["강북구", 4, 0, 22],\r
  ["도봉구", 5, 0, 18],\r
  ["노원구", 6, 0, 34],\r
  ["서대문구", 2, 1, 26],\r
  ["종로구", 3, 1, 15],\r
  ["성북구", 4, 1, 29],\r
  ["동대문구", 5, 1, 27],\r
  ["중랑구", 6, 1, 24],\r
  ["강서구", 0, 2, 44],\r
  ["마포구", 2, 2, 47],\r
  ["중구", 3, 2, 19],\r
  ["성동구", 4, 2, 33],\r
  ["광진구", 5, 2, 36],\r
  ["강동구", 6, 2, 38],\r
  ["양천구", 0, 3, 35],\r
  ["영등포구", 1, 3, 45],\r
  ["동작구", 2, 3, 32],\r
  ["용산구", 3, 3, 25],\r
  ["구로구", 0, 4, 30],\r
  ["금천구", 1, 4, null],\r
  ["관악구", 2, 4, 41],\r
  ["서초구", 3, 4, 52],\r
  ["강남구", 4, 4, 58],\r
  ["송파구", 5, 4, 55],\r
] as const;\r
\r
const REGIONS = DISTRICTS.map(([name, col, row, value]) => ({ id: name, name, col, row, value }));\r
const BREAKS = [20, 30, 40, 50];\r
const RANGES: readonly (readonly [number, number | null])[] = [\r
  [0, 20],\r
  [20, 30],\r
  [30, 40],\r
  [40, 50],\r
  [50, null],\r
];\r
\r
function rangeText([from, to]: readonly [number, number | null]) {\r
  return to === null ? \`\${from}천 이상\` : \`\${from}–\${to}천\`;\r
}\r
\r
export function ChoroplethMapDemo() {\r
  return (\r
    <section className="w-80 rounded-xl border border-slate-200 bg-white p-3">\r
      <ChoroplethMap\r
        regions={REGIONS}\r
        breaks={BREAKS}\r
        labels={{\r
          title: "구별 배달 주문 (11월)",\r
          legend: "주문 수 구간",\r
          noData: "자료 없음",\r
          hint: "화살표 키로 구 이동",\r
          step: rangeText,\r
          readout: (region, step) =>\r
            region.value === null || step === null\r
              ? \`\${region.name} · 자료 없음\`\r
              : \`\${region.name} · \${region.value}천 건 · \${rangeText(RANGES[step]!)} 구간\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};