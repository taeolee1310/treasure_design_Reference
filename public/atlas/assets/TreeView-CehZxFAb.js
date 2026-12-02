var e=`import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";\r
\r
export interface TreeNode {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly children?: readonly TreeNode[];\r
}\r
\r
export interface TreeViewProps {\r
  readonly label: string;\r
  readonly nodes: readonly TreeNode[];\r
  readonly selected: string | null;\r
  readonly onSelect: (id: string) => void;\r
  readonly defaultExpanded?: readonly string[];\r
}\r
\r
interface VisibleNode {\r
  readonly node: TreeNode;\r
  readonly level: number;\r
  readonly parentId: string | null;\r
}\r
\r
/**\r
 * Nested list like a file explorer (WAI-ARIA tree). One Tab stop; ↑/↓ move between\r
 * visible items, → opens a folder or steps into it, ← closes it or goes to the parent,\r
 * Enter selects. Folders show their state with aria-expanded.\r
 */\r
export function TreeView({\r
  label,\r
  nodes,\r
  selected,\r
  onSelect,\r
  defaultExpanded = [],\r
}: TreeViewProps) {\r
  const baseId = useId();\r
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set(defaultExpanded));\r
  const [focusedId, setFocusedId] = useState(selected ?? nodes[0]?.id ?? "");\r
  const itemRefs = useRef(new Map<string, HTMLLIElement>());\r
\r
  const visible = useMemo(() => {\r
    const result: VisibleNode[] = [];\r
    const walk = (list: readonly TreeNode[], level: number, parentId: string | null) => {\r
      for (const node of list) {\r
        result.push({ node, level, parentId });\r
        if (node.children && expanded.has(node.id)) walk(node.children, level + 1, node.id);\r
      }\r
    };\r
    walk(nodes, 1, null);\r
    return result;\r
  }, [nodes, expanded]);\r
\r
  function focus(id: string) {\r
    setFocusedId(id);\r
    itemRefs.current.get(id)?.focus();\r
  }\r
\r
  function toggle(id: string, open: boolean) {\r
    setExpanded((current) => {\r
      const next = new Set(current);\r
      if (open) next.add(id);\r
      else next.delete(id);\r
      return next;\r
    });\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {\r
    const index = visible.findIndex((item) => item.node.id === focusedId);\r
    const current = visible[index];\r
    if (!current) return;\r
    const isFolder = Boolean(current.node.children);\r
    const isOpen = expanded.has(current.node.id);\r
    const actions: Record<string, () => void> = {\r
      ArrowDown: () => {\r
        const next = visible[index + 1];\r
        if (next) focus(next.node.id);\r
      },\r
      ArrowUp: () => {\r
        const previous = visible[index - 1];\r
        if (previous) focus(previous.node.id);\r
      },\r
      ArrowRight: () => {\r
        if (isFolder && !isOpen) toggle(current.node.id, true);\r
        else if (isFolder && current.node.children?.[0]) focus(current.node.children[0].id);\r
      },\r
      ArrowLeft: () => {\r
        if (isFolder && isOpen) toggle(current.node.id, false);\r
        else if (current.parentId) focus(current.parentId);\r
      },\r
      Home: () => focus(visible[0]!.node.id),\r
      End: () => focus(visible.at(-1)!.node.id),\r
      Enter: () => (isFolder ? toggle(current.node.id, !isOpen) : onSelect(current.node.id)),\r
    };\r
    const action = actions[event.key];\r
    if (action) {\r
      event.preventDefault();\r
      action();\r
    }\r
  }\r
\r
  function renderNodes(list: readonly TreeNode[], level: number) {\r
    return list.map((node) => {\r
      const isFolder = Boolean(node.children);\r
      const isOpen = expanded.has(node.id);\r
      return (\r
        <li\r
          key={node.id}\r
          ref={(element) => {\r
            if (element) itemRefs.current.set(node.id, element);\r
            else itemRefs.current.delete(node.id);\r
          }}\r
          role="treeitem"\r
          aria-level={level}\r
          // Name the item by its own label only, not by the nested items inside it.\r
          aria-labelledby={\`\${baseId}-\${node.id}\`}\r
          aria-expanded={isFolder ? isOpen : undefined}\r
          aria-selected={isFolder ? undefined : selected === node.id}\r
          tabIndex={focusedId === node.id ? 0 : -1}\r
          onFocus={(event) => {\r
            if (event.target === event.currentTarget) setFocusedId(node.id);\r
          }}\r
          onClick={(event) => {\r
            event.stopPropagation();\r
            setFocusedId(node.id);\r
            if (isFolder) toggle(node.id, !isOpen);\r
            else onSelect(node.id);\r
          }}\r
          className="cursor-pointer text-sm text-slate-700 focus:outline-none [&:focus-visible>span]:ring-2 [&:focus-visible>span]:ring-blue-600"\r
        >\r
          <span\r
            className={\`flex items-center gap-1.5 rounded-md py-1 pr-2 hover:bg-slate-100 \${selected === node.id ? "bg-blue-50 font-medium text-blue-900" : ""}\`}\r
            style={{ paddingLeft: 4 + (level - 1) * 16 }}\r
          >\r
            <span\r
              aria-hidden="true"\r
              className={\`w-3 text-xs text-slate-400 \${isOpen ? "rotate-90" : ""} transition-transform motion-reduce:transition-none\`}\r
            >\r
              {isFolder ? "›" : ""}\r
            </span>\r
            <svg\r
              viewBox="0 0 16 16"\r
              aria-hidden="true"\r
              className={\`size-4 \${isFolder ? "text-amber-500" : "text-slate-400"}\`}\r
              fill="currentColor"\r
            >\r
              {isFolder ? (\r
                <path d="M1.5 3.5A1.5 1.5 0 0 1 3 2h3.2l1.5 1.5H13A1.5 1.5 0 0 1 14.5 5v7.5A1.5 1.5 0 0 1 13 14H3a1.5 1.5 0 0 1-1.5-1.5Z" />\r
              ) : (\r
                <path d="M4 1.5h5l3.5 3.5v8.5A1 1 0 0 1 11.5 14.5h-7.5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm5 0V5h3.5" />\r
              )}\r
            </svg>\r
            <span id={\`\${baseId}-\${node.id}\`}>{node.label}</span>\r
          </span>\r
          {isFolder && isOpen ? (\r
            <ul role="group">{renderNodes(node.children ?? [], level + 1)}</ul>\r
          ) : null}\r
        </li>\r
      );\r
    });\r
  }\r
\r
  return (\r
    <ul\r
      role="tree"\r
      aria-label={label}\r
      onKeyDown={handleKeyDown}\r
      className="rounded-xl border border-slate-200 bg-white p-1.5"\r
    >\r
      {renderNodes(nodes, 1)}\r
    </ul>\r
  );\r
}\r
`;export{e as default};