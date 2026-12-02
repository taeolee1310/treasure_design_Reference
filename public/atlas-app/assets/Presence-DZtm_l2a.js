var e=`const states = {\r
  online: { color: "bg-emerald-500", label: "온라인" },\r
  away: { color: "bg-amber-400", label: "자리 비움" },\r
  offline: { color: "bg-slate-300", label: "오프라인" },\r
} as const;\r
\r
export type PresenceState = keyof typeof states;\r
\r
export interface PresenceProps {\r
  readonly name: string;\r
  readonly state: PresenceState;\r
  readonly labels?: Partial<Record<PresenceState, string>>;\r
}\r
\r
/**\r
 * Initial with a small status dot in the corner (online, away, offline). The state is\r
 * part of the accessible name and the dot shape differs for away (half), so it is not\r
 * conveyed by colour alone.\r
 */\r
export function Presence({ name, state, labels = {} }: PresenceProps) {\r
  const label = labels[state] ?? states[state].label;\r
  return (\r
    <span\r
      role="img"\r
      aria-label={\`\${name}, \${label}\`}\r
      className="relative inline-grid size-9 place-items-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700"\r
    >\r
      <span aria-hidden="true">{[...name][0]}</span>\r
      <span\r
        aria-hidden="true"\r
        className={\`absolute -right-0.5 -bottom-0.5 size-3 rounded-full ring-2 ring-white \${states[state].color} \${state === "away" ? "[clip-path:inset(0_0_0_50%)]" : ""} \${state === "offline" ? "border-2 border-slate-400 bg-white" : ""}\`}\r
      />\r
    </span>\r
  );\r
}\r
`;export{e as default};