var e=`import { PolarAreaChart } from "@/shared/ui/patterns/polar-area-chart/PolarAreaChart";\r
\r
const RAIN = [20, 25, 50, 75, 95, 130, 380, 350, 140, 50, 50, 22];\r
\r
export function PolarAreaChartDemo() {\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <PolarAreaChart\r
        title="서울 월별 강수량"\r
        data={RAIN.map((value, index) => ({ label: \`\${index + 1}월\`, value }))}\r
        format={(value) => \`\${value}mm\`}\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};