var e=`export interface HierarchyNode {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly parentId: string | null;\r
}\r
\r
/** Returns the structural parent node in the hierarchy, or null when already at the root. */\r
export function getParentNode<T extends HierarchyNode>(\r
  nodes: readonly T[],\r
  currentId: string,\r
): T | null {\r
  const current = nodes.find((node) => node.id === currentId);\r
  if (!current?.parentId) return null;\r
  return nodes.find((node) => node.id === current.parentId) ?? null;\r
}\r
\r
/** Builds the ancestor chain from root down to \`currentId\`. */\r
export function getHierarchyPath<T extends HierarchyNode>(\r
  nodes: readonly T[],\r
  currentId: string,\r
): readonly T[] {\r
  const path: T[] = [];\r
  const visited = new Set<string>();\r
  let cursor = nodes.find((node) => node.id === currentId);\r
\r
  while (cursor && !visited.has(cursor.id)) {\r
    visited.add(cursor.id);\r
    path.unshift(cursor);\r
    cursor = cursor.parentId ? nodes.find((node) => node.id === cursor?.parentId) : undefined;\r
  }\r
\r
  return path;\r
}\r
\r
export interface HierarchyBackButtonProps {\r
  /** Label of the structural parent screen (e.g. "이어폰", "음향"). */\r
  readonly parentLabel?: string;\r
  readonly onNavigateUp: () => void;\r
  readonly disabled?: boolean;\r
}\r
\r
/**\r
 * Up / Hierarchy back button that always steps one level up the information architecture,\r
 * regardless of whether the user arrived via deep link, notification, or search.\r
 */\r
export function HierarchyBackButton({\r
  parentLabel,\r
  onNavigateUp,\r
  disabled = false,\r
}: HierarchyBackButtonProps) {\r
  const isDisabled = disabled || !parentLabel;\r
  const accessibleLabel = parentLabel ? \`상위 \${parentLabel} 화면으로 이동\` : "상위 화면 없음";\r
\r
  return (\r
    <button\r
      type="button"\r
      disabled={isDisabled}\r
      aria-label={accessibleLabel}\r
      onClick={onNavigateUp}\r
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"\r
    >\r
      <span aria-hidden="true">←</span>\r
      <span>{parentLabel ?? "최상위"}</span>\r
    </button>\r
  );\r
}\r
`;export{e as default};