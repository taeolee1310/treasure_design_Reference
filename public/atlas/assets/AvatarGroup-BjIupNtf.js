var e=`export interface AvatarGroupProps {\r
  readonly people: readonly string[];\r
  /** How many faces to show before the "+N" bubble. */\r
  readonly max?: number;\r
  /** Accessible summary, e.g. (shown, rest) => \`\${shown.join(", ")} 외 \${rest}명\`. */\r
  readonly summary?: (shown: readonly string[], rest: number) => string;\r
}\r
\r
const colors = [\r
  "bg-amber-200",\r
  "bg-sky-200",\r
  "bg-emerald-200",\r
  "bg-rose-200",\r
  "bg-violet-200",\r
] as const;\r
\r
/**\r
 * Overlapping initials for a group of people with a "+N" bubble for the rest. The whole\r
 * group has one accessible name that lists who is shown and how many more there are.\r
 */\r
export function AvatarGroup({\r
  people,\r
  max = 3,\r
  summary = (shown, rest) => (rest > 0 ? \`\${shown.join(", ")} 외 \${rest}명\` : shown.join(", ")),\r
}: AvatarGroupProps) {\r
  const shown = people.slice(0, max);\r
  const rest = people.length - shown.length;\r
  return (\r
    <span role="img" aria-label={summary(shown, rest)} className="flex -space-x-2">\r
      {shown.map((person, index) => (\r
        <span\r
          key={person}\r
          aria-hidden="true"\r
          className={\`grid size-9 place-items-center rounded-full text-sm font-semibold text-slate-800 ring-2 ring-white \${colors[index % colors.length]}\`}\r
        >\r
          {[...person][0]}\r
        </span>\r
      ))}\r
      {rest > 0 ? (\r
        <span\r
          aria-hidden="true"\r
          className="grid size-9 place-items-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600 ring-2 ring-white"\r
        >\r
          +{rest}\r
        </span>\r
      ) : null}\r
    </span>\r
  );\r
}\r
`;export{e as default};