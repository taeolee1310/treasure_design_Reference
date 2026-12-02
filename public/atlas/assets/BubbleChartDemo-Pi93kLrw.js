var e=`import { BubbleChart } from "@/shared/ui/patterns/bubble-chart/BubbleChart";\r
\r
export function BubbleChartDemo() {\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <BubbleChart\r
        title="카테고리별 가격과 판매량"\r
        xLabel="평균 가격(만 원)"\r
        yLabel="판매량(개)"\r
        sizeLabel="리뷰 수"\r
        xMax={10}\r
        yMax={1000}\r
        data={[\r
          { label: "모자", x: 2, y: 900, size: 150 },\r
          { label: "셔츠", x: 4, y: 820, size: 320 },\r
          { label: "바지", x: 5, y: 540, size: 180 },\r
          { label: "니트", x: 6, y: 610, size: 410 },\r
          { label: "원피스", x: 7, y: 300, size: 260 },\r
          { label: "가방", x: 9, y: 180, size: 90 },\r
        ]}\r
        describe={(d) => \`\${d.label} · \${d.x}만 원 · \${d.y}개 · 리뷰 \${d.size}개\`}\r
        sizeNote={(label) => \`원 크기: \${label}\`}\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};