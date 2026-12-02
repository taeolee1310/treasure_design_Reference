var e=`import { SlopeChart } from "@/shared/ui/patterns/slope-chart/SlopeChart";\r
\r
export function SlopeChartDemo() {\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <SlopeChart\r
        title="결제 수단 비중"\r
        beforeLabel="작년"\r
        afterLabel="올해"\r
        items={[\r
          { label: "카드", before: 58, after: 44 },\r
          { label: "간편결제", before: 22, after: 41 },\r
          { label: "계좌이체", before: 15, after: 11 },\r
          { label: "휴대폰", before: 5, after: 4 },\r
        ]}\r
        format={(value) => \`\${value}%\`}\r
        min={0}\r
        max={60}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};