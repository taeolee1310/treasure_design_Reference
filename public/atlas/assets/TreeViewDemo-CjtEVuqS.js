var e=`import { useState } from "react";\r
\r
import { TreeView, type TreeNode } from "@/shared/ui/patterns/tree-view/TreeView";\r
\r
const NODES: readonly TreeNode[] = [\r
  {\r
    id: "design",\r
    label: "디자인",\r
    children: [\r
      { id: "logo", label: "로고.svg" },\r
      {\r
        id: "icons",\r
        label: "아이콘",\r
        children: [\r
          { id: "home", label: "홈.svg" },\r
          { id: "search", label: "검색.svg" },\r
        ],\r
      },\r
    ],\r
  },\r
  { id: "docs", label: "문서", children: [{ id: "guide", label: "가이드.md" }] },\r
  { id: "readme", label: "README.md" },\r
];\r
\r
const LABELS: Record<string, string> = {\r
  logo: "로고.svg",\r
  home: "홈.svg",\r
  search: "검색.svg",\r
  guide: "가이드.md",\r
  readme: "README.md",\r
};\r
\r
export function TreeViewDemo() {\r
  const [selected, setSelected] = useState<string | null>("logo");\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <TreeView\r
        label="프로젝트 파일"\r
        nodes={NODES}\r
        selected={selected}\r
        onSelect={setSelected}\r
        defaultExpanded={["design"]}\r
      />\r
      <p className="text-xs text-slate-500">{selected ? \`열린 파일: \${LABELS[selected]}\` : ""}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};