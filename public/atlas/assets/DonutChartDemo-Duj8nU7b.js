var e=`import { DonutChart } from "@/shared/ui/patterns/donut-chart/DonutChart";\r
\r
export function DonutChartDemo() {\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <DonutChart\r
        title="11월 지출"\r
        data={[\r
          { label: "식비", value: 52 },\r
          { label: "주거", value: 20 },\r
          { label: "교통", value: 18 },\r
          { label: "기타", value: 10 },\r
        ]}\r
        format={(value) => \`\${value}만 원\`}\r
        totalLabel="합계"\r
        otherLabel="기타"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};