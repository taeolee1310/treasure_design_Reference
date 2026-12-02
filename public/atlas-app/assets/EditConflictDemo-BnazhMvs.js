var e=`import { EditConflict } from "@/shared/ui/patterns/edit-conflict/EditConflict";\r
\r
export function EditConflictDemo() {\r
  return (\r
    <section className="w-80 space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-sm font-semibold text-slate-900">기획전 편집 · 버전 2에서 수정 중</h3>\r
      <EditConflict\r
        fields={[\r
          { id: "title", label: "제목" },\r
          { id: "discount", label: "할인율" },\r
        ]}\r
        base={{ title: "겨울 니트 기획전", discount: "10%" }}\r
        initialDraft={{ title: "연말 니트 기획전", discount: "10%" }}\r
        theirs={{ title: "겨울 니트 특가전", discount: "20%" }}\r
        theirAuthor="지수"\r
        theirVersion={3}\r
        labels={{\r
          save: "저장",\r
          saveResolved: "고른 내용으로 저장",\r
          conflict: (author) => \`\${author}님이 먼저 저장했어요. 겹친 칸을 골라 주세요\`,\r
          mine: "내 수정",\r
          theirs: (author) => \`\${author} 수정\`,\r
          merged: (fieldLabels, author) =>\r
            \`\${fieldLabels.join(", ")}은 \${author}님 수정을 반영해요\`,\r
          saved: (version) => \`버전 \${version}로 저장했어요\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};