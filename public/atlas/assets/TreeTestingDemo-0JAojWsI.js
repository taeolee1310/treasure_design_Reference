var e=`import { useState } from "react";\r
\r
const TREE = [\r
  { name: "쇼핑", depth: 0 },\r
  { name: "마이페이지", depth: 0 },\r
  { name: "주문 내역", depth: 1 },\r
  { name: "반품 신청", depth: 2 },\r
  { name: "회원 정보", depth: 1 },\r
  { name: "고객센터", depth: 0 },\r
  { name: "자주 묻는 질문", depth: 1 },\r
  { name: "1:1 문의", depth: 1 },\r
];\r
\r
const PATHS = {\r
  success: {\r
    label: "성공한 경로",\r
    nodes: ["마이페이지", "주문 내역", "반품 신청"],\r
    note: "62%가 마이페이지 → 주문 내역 → 반품 신청으로 찾았어요",\r
  },\r
  wrong: {\r
    label: "틀린 경로",\r
    nodes: ["고객센터", "자주 묻는 질문"],\r
    note: "30%가 고객센터 → 자주 묻는 질문에서 멈췄어요",\r
  },\r
};\r
\r
export function TreeTestingDemo() {\r
  const [path, setPath] = useState<keyof typeof PATHS>("success");\r
  const current = PATHS[path];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-800">\r
        과제: 주문한 운동화를 반품하려면 어디로 가나요?\r
      </p>\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">참가자 경로</legend>\r
        {(Object.keys(PATHS) as (keyof typeof PATHS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="tree-path"\r
              className="sr-only"\r
              checked={path === id}\r
              onChange={() => setPath(id)}\r
            />\r
            {PATHS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <ul className="grid gap-0.5 text-sm">\r
        {TREE.map((node) => {\r
          const on = current.nodes.includes(node.name);\r
          return (\r
            <li\r
              key={node.name}\r
              style={{ paddingLeft: node.depth * 16 }}\r
              className={\r
                on\r
                  ? path === "success"\r
                    ? "font-semibold text-emerald-700"\r
                    : "font-semibold text-rose-700"\r
                  : "text-slate-500"\r
              }\r
            >\r
              {node.depth > 0 ? "└ " : ""}\r
              {node.name}\r
            </li>\r
          );\r
        })}\r
      </ul>\r
      <p role="status" className="text-xs text-slate-600">\r
        {current.note}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};