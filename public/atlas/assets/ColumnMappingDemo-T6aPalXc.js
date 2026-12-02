var e=`import { ColumnMapping } from "@/shared/ui/patterns/column-mapping/ColumnMapping";\r
\r
const COLUMNS = [\r
  { name: "이름", sample: "김서연" },\r
  { name: "연락처", sample: "010-2481-3579" },\r
  { name: "가입일", sample: "2026-03-14" },\r
] as const;\r
\r
const FIELDS = [\r
  { id: "name", label: "고객 이름" },\r
  { id: "phone", label: "휴대전화 번호" },\r
] as const;\r
\r
export function ColumnMappingDemo() {\r
  return (\r
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <header className="flex items-baseline justify-between">\r
        <h3 className="text-base font-semibold text-slate-900">고객.csv</h3>\r
        <p className="text-xs text-slate-500">열 3개 · 248행</p>\r
      </header>\r
      <ColumnMapping\r
        columns={COLUMNS}\r
        fields={FIELDS}\r
        initialMapping={{ name: "이름" }}\r
        placeholder="열 선택"\r
        previewLabel="첫 행 미리보기"\r
        unmappedLabel="연결 안 됨"\r
        progressLabel={(mapped, total) => \`\${total}개 중 \${mapped}개 연결\`}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};