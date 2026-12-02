var e=`import { useState } from "react";\r
\r
import {\r
  getHierarchyPath,\r
  getParentNode,\r
  HierarchyBackButton,\r
  type HierarchyNode,\r
} from "@/shared/ui/patterns/hierarchy-back/HierarchyBack";\r
\r
const HIERARCHY: readonly HierarchyNode[] = [\r
  { id: "home", label: "홈", parentId: null },\r
  { id: "audio", label: "음향", parentId: "home" },\r
  { id: "earbuds", label: "이어폰", parentId: "audio" },\r
  { id: "wireless", label: "무선 이어폰", parentId: "earbuds" },\r
];\r
\r
export function HierarchyBackDemo() {\r
  const [currentId, setCurrentId] = useState("wireless");\r
  const [viaDeepLink, setViaDeepLink] = useState(true);\r
\r
  const current = HIERARCHY.find((node) => node.id === currentId) ?? HIERARCHY[0]!;\r
  const parent = getParentNode(HIERARCHY, current.id);\r
  const path = getHierarchyPath(HIERARCHY, current.id);\r
  const children = HIERARCHY.filter((node) => node.parentId === current.id);\r
\r
  return (\r
    <div className="flex h-64 w-full max-w-xs flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-100 px-3 py-2">\r
        <HierarchyBackButton\r
          parentLabel={parent?.label}\r
          disabled={!parent}\r
          onNavigateUp={() => {\r
            if (!parent) return;\r
            setViaDeepLink(false);\r
            setCurrentId(parent.id);\r
          }}\r
        />\r
        <span className="text-xs text-slate-500">{path.length}단계</span>\r
      </header>\r
\r
      <div className="flex-1 space-y-2.5 p-4">\r
        {viaDeepLink && current.id === "wireless" ? (\r
          <span className="inline-block rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">\r
            알림으로 바로 열림\r
          </span>\r
        ) : null}\r
\r
        <h3 className="text-base font-semibold text-slate-900">{current.label}</h3>\r
\r
        {children.length > 0 ? (\r
          <div className="space-y-1.5">\r
            {children.map((child) => (\r
              <button\r
                key={child.id}\r
                type="button"\r
                onClick={() => {\r
                  setViaDeepLink(false);\r
                  setCurrentId(child.id);\r
                }}\r
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              >\r
                <span>{child.label}</span>\r
                <span aria-hidden="true" className="text-slate-400">\r
                  ›\r
                </span>\r
              </button>\r
            ))}\r
            {current.id === "home" ? (\r
              <button\r
                type="button"\r
                onClick={() => {\r
                  setViaDeepLink(true);\r
                  setCurrentId("wireless");\r
                }}\r
                className="w-full rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              >\r
                알림으로 무선 이어폰 바로 열기\r
              </button>\r
            ) : (\r
              <p className="text-xs text-slate-500">상위 계층으로 한 단계 올라왔어요.</p>\r
            )}\r
          </div>\r
        ) : (\r
          <p className="text-sm text-slate-600">진입 경로와 무관하게 상위 목록으로 이동해요.</p>\r
        )}\r
      </div>\r
\r
      <p\r
        aria-label="계층 경로"\r
        className="truncate border-t border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-500"\r
      >\r
        계층: {path.map((node) => node.label).join(" › ")}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};