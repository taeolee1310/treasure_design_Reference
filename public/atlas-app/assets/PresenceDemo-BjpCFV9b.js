var e=`import { useState } from "react";\r
\r
import { Presence, type PresenceState } from "@/shared/ui/patterns/presence/Presence";\r
\r
const LABELS: Record<PresenceState, string> = {\r
  online: "온라인",\r
  away: "자리 비움",\r
  offline: "오프라인",\r
};\r
\r
export function PresenceDemo() {\r
  const [mine, setMine] = useState<PresenceState>("online");\r
  const team = [\r
    { name: "나", state: mine },\r
    { name: "김하늘", state: "away" as const },\r
    { name: "이도윤", state: "offline" as const },\r
  ];\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <ul className="space-y-2">\r
        {team.map((person) => (\r
          <li key={person.name} className="flex items-center gap-3 text-sm">\r
            <Presence name={person.name} state={person.state} labels={LABELS} />\r
            <span className="flex-1 text-slate-800">{person.name}</span>\r
            <span aria-hidden="true" className="text-xs text-slate-500">\r
              {LABELS[person.state]}\r
            </span>\r
          </li>\r
        ))}\r
      </ul>\r
      <label className="flex items-center justify-between text-xs text-slate-600">\r
        내 상태\r
        <select\r
          value={mine}\r
          onChange={(event) => setMine(event.target.value as PresenceState)}\r
          className="rounded-md border border-slate-300 px-2 py-1"\r
        >\r
          {(Object.keys(LABELS) as PresenceState[]).map((state) => (\r
            <option key={state} value={state}>\r
              {LABELS[state]}\r
            </option>\r
          ))}\r
        </select>\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};