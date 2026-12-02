var e=`import { useId } from "react";\r
\r
export interface ListGroup {\r
  readonly title: string;\r
  readonly items: readonly string[];\r
}\r
\r
export interface GroupedListProps {\r
  readonly label: string;\r
  readonly groups: readonly ListGroup[];\r
  readonly height?: number;\r
}\r
\r
/**\r
 * Long list split into groups whose header sticks to the top while its items scroll\r
 * past (position: sticky). Each group is a labelled list, so screen readers can jump\r
 * between headings and hear each group's size.\r
 */\r
export function GroupedList({ label, groups, height = 260 }: GroupedListProps) {\r
  const id = useId();\r
  return (\r
    <div\r
      role="region"\r
      aria-label={label}\r
      tabIndex={0}\r
      className="overflow-y-auto rounded-xl border border-slate-200 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"\r
      style={{ height }}\r
    >\r
      {groups.map((group, index) => (\r
        <section key={group.title} aria-labelledby={\`\${id}-\${index}\`}>\r
          <h3\r
            id={\`\${id}-\${index}\`}\r
            className="sticky top-0 border-b border-slate-200 bg-slate-50/95 px-4 py-1 text-xs font-semibold text-slate-600 backdrop-blur"\r
          >\r
            {group.title}\r
          </h3>\r
          <ul aria-labelledby={\`\${id}-\${index}\`} className="divide-y divide-slate-100">\r
            {group.items.map((item) => (\r
              <li key={item} className="px-4 py-2.5 text-sm text-slate-800">\r
                {item}\r
              </li>\r
            ))}\r
          </ul>\r
        </section>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};