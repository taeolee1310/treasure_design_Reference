var e=`import { Heatmap } from "@/shared/ui/patterns/heatmap/Heatmap";\r
\r
export function HeatmapDemo() {\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <Heatmap\r
        title="시간대별 주문"\r
        rows={["월", "화", "수", "목", "금"]}\r
        columns={["9시", "12시", "15시", "18시", "21시"]}\r
        values={[\r
          [4, 18, 9, 30, 22],\r
          [6, 20, 11, 42, 25],\r
          [5, 16, 8, 28, 19],\r
          [7, 22, 12, 35, 27],\r
          [9, 25, 14, 48, 38],\r
        ]}\r
        describe={(row, column, value) => \`\${row} \${column} · \${value}건\`}\r
        lowLabel="적음"\r
        highLabel="많음"\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};