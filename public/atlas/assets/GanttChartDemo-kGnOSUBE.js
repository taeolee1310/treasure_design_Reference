var e=`import { GanttChart } from "@/shared/ui/patterns/gantt-chart/GanttChart";\r
\r
const TASKS = [\r
  { id: "plan", name: "기획", start: 0, days: 3 },\r
  { id: "design", name: "디자인", start: 3, days: 4, after: "plan" },\r
  { id: "build", name: "개발", start: 7, days: 6, after: "design" },\r
  { id: "qa", name: "QA", start: 13, days: 3, after: "build" },\r
];\r
\r
export function GanttChartDemo() {\r
  return (\r
    <section className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4">\r
      <GanttChart\r
        tasks={TASKS}\r
        span={20}\r
        labels={{\r
          title: "앱 출시 일정",\r
          resize: (task) => \`\${task} 기간\`,\r
          day: (index) => \`12/\${index + 1}\`,\r
          status: ({ lastDay, pushed }) =>\r
            pushed.length === 0\r
              ? \`12월 \${lastDay + 1}일 끝 · 막대 끝을 끌어 기간을 바꾸세요\`\r
              : \`\${pushed.map((task) => \`\${task.name} \${task.shift}일\`).join(", ")} 밀림 · 12월 \${lastDay + 1}일 끝\`,\r
          table: "표로 보기",\r
          task: "작업",\r
          period: "기간",\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};