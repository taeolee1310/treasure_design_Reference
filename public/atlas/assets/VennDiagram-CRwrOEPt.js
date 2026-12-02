var e=`import { useId, useState } from "react";\r
\r
export interface VennSet {\r
  readonly key: string;\r
  readonly label: string;\r
}\r
\r
export interface VennRegion {\r
  /** Keys of the sets this region belongs to, e.g. ["email", "push"]. */\r
  readonly sets: readonly string[];\r
  readonly value: number;\r
}\r
\r
export interface VennDiagramProps {\r
  readonly title: string;\r
  /** Two or three sets. Circles are the same size; the numbers carry the sizes. */\r
  readonly sets: readonly VennSet[];\r
  /** Every region with its exclusive count: only A, A and B only, all three… */\r
  readonly regions: readonly VennRegion[];\r
  readonly format?: (value: number) => string;\r
  readonly describe?: (set: string, total: string, shared: string) => string;\r
}\r
\r
const CIRCLES = {\r
  2: [\r
    [95, 100],\r
    [145, 100],\r
  ],\r
  3: [\r
    [95, 82],\r
    [145, 82],\r
    [120, 125],\r
  ],\r
} as const;\r
const STROKES = ["stroke-blue-600", "stroke-orange-500", "stroke-teal-500"];\r
const FILLS = ["fill-blue-600", "fill-orange-500", "fill-teal-500"];\r
const SWATCH = ["bg-blue-600", "bg-orange-500", "bg-teal-500"];\r
\r
function labelPoint(members: readonly number[], centres: readonly (readonly [number, number])[]) {\r
  if (members.length === centres.length && centres.length > 1) {\r
    const x = centres.reduce((sum, [cx]) => sum + cx, 0) / centres.length;\r
    const y = centres.reduce((sum, [, cy]) => sum + cy, 0) / centres.length;\r
    return [x, y + (centres.length === 3 ? 4 : 0)] as const;\r
  }\r
  const mx = centres.reduce((sum, [cx]) => sum + cx, 0) / centres.length;\r
  const my = centres.reduce((sum, [, cy]) => sum + cy, 0) / centres.length;\r
  const ax = members.reduce((sum, index) => sum + (centres[index]?.[0] ?? 0), 0) / members.length;\r
  const ay = members.reduce((sum, index) => sum + (centres[index]?.[1] ?? 0), 0) / members.length;\r
  const push = members.length === 1 ? 1.1 : 1.6;\r
  return [ax + (ax - mx) * push, ay + (ay - my) * push] as const;\r
}\r
\r
/**\r
 * Two or three overlapping circles with the count of every region written inside, for\r
 * how groups overlap. Choosing a set in the legend outlines it and reads out its total\r
 * and how many belong to every set.\r
 */\r
export function VennDiagram({\r
  title,\r
  sets,\r
  regions,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  describe = (set, total, shared) => \`\${set} \${total}, 모두 겹친 부분 \${shared}\`,\r
}: VennDiagramProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const centres = CIRCLES[sets.length === 2 ? 2 : 3];\r
  const indexOf = (key: string) => sets.findIndex((set) => set.key === key);\r
  const totalOf = (key: string) =>\r
    regions\r
      .filter((region) => region.sets.includes(key))\r
      .reduce((sum, region) => sum + region.value, 0);\r
  const shared = regions.find((region) => region.sets.length === sets.length)?.value ?? 0;\r
  const current = active === null ? null : sets[active];\r
\r
  return (\r
    <figure aria-labelledby={id} className="grid gap-2">\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <svg viewBox="0 0 240 200" aria-hidden="true" className="w-full max-w-64 justify-self-center">\r
        {centres.map(([cx, cy], index) => (\r
          <circle\r
            key={sets[index]?.key ?? index}\r
            cx={cx}\r
            cy={cy}\r
            r={60}\r
            strokeWidth={active === index ? 3 : 1.5}\r
            fillOpacity={active === null || active === index ? 0.18 : 0.06}\r
            className={\`\${FILLS[index]} \${STROKES[index]} transition-[fill-opacity] duration-200\`}\r
          />\r
        ))}\r
        {regions.map((region) => {\r
          const members = region.sets.map(indexOf).filter((index) => index >= 0);\r
          const [x, y] = labelPoint(members, centres);\r
          return (\r
            <text\r
              key={region.sets.join("+")}\r
              x={x}\r
              y={y}\r
              textAnchor="middle"\r
              dominantBaseline="middle"\r
              className="fill-slate-900 text-[11px] font-semibold"\r
            >\r
              {format(region.value)}\r
            </text>\r
          );\r
        })}\r
      </svg>\r
      <ul className="flex flex-wrap justify-center gap-1.5 text-xs">\r
        {sets.map((set, index) => (\r
          <li key={set.key}>\r
            <button\r
              type="button"\r
              aria-pressed={active === index}\r
              onClick={() => setActive((value) => (value === index ? null : index))}\r
              className="flex items-center gap-1.5 rounded-full border border-slate-200 px-2.5 py-1 text-slate-700 aria-pressed:border-slate-900 aria-pressed:font-semibold aria-pressed:text-slate-900"\r
            >\r
              <span aria-hidden="true" className={\`size-2.5 rounded-full \${SWATCH[index]}\`} />\r
              {set.label}\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
      <p aria-live="polite" className="h-4 text-center text-xs text-slate-700">\r
        {current ? describe(current.label, format(totalOf(current.key)), format(shared)) : ""}\r
      </p>\r
      <ul className="sr-only">\r
        {regions.map((region) => (\r
          <li key={region.sets.join("+")}>\r
            {region.sets.map((key) => sets[indexOf(key)]?.label).join(", ")}: {format(region.value)}\r
          </li>\r
        ))}\r
      </ul>\r
    </figure>\r
  );\r
}\r
`;export{e as default};