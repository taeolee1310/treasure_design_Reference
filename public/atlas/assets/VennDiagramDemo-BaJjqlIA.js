var e=`import { VennDiagram } from "@/shared/ui/patterns/venn-diagram/VennDiagram";\r
\r
export function VennDiagramDemo() {\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-white p-5">\r
      <VennDiagram\r
        title="마케팅 수신 동의"\r
        sets={[\r
          { key: "email", label: "이메일" },\r
          { key: "push", label: "앱 푸시" },\r
          { key: "sms", label: "문자" },\r
        ]}\r
        regions={[\r
          { sets: ["email"], value: 320 },\r
          { sets: ["push"], value: 280 },\r
          { sets: ["sms"], value: 150 },\r
          { sets: ["email", "push"], value: 120 },\r
          { sets: ["email", "sms"], value: 60 },\r
          { sets: ["push", "sms"], value: 90 },\r
          { sets: ["email", "push", "sms"], value: 40 },\r
        ]}\r
        format={(value) => \`\${value}명\`}\r
        describe={(set, total, shared) => \`\${set} 동의 \${total}, 세 가지 모두 \${shared}\`}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};