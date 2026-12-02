var e=`export type VoiceModePhase = "idle" | "listening" | "thinking" | "speaking";\r
\r
export interface VoiceModePanelProps {\r
  readonly phase: VoiceModePhase;\r
  readonly transcript?: string;\r
  readonly reply?: string;\r
  readonly onStart: () => void;\r
  readonly onStop: () => void;\r
}\r
\r
const PHASE_LABELS: Readonly<Record<VoiceModePhase, string>> = {\r
  idle: "대기 중",\r
  listening: "듣는 중",\r
  thinking: "생각하는 중",\r
  speaking: "말하는 중",\r
};\r
\r
const BAR_HEIGHTS = ["h-3", "h-6", "h-8", "h-5", "h-7", "h-4"] as const;\r
\r
/**\r
 * Full-focus voice conversation panel that clearly communicates listening, thinking, and\r
 * speaking states alongside live captions so users can verify recognition and interrupt at\r
 * any time.\r
 */\r
export function VoiceModePanel({ phase, transcript, reply, onStart, onStop }: VoiceModePanelProps) {\r
  const active = phase !== "idle";\r
\r
  return (\r
    <section\r
      aria-label="음성 대화"\r
      className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center"\r
    >\r
      <div aria-hidden="true" className="flex h-10 items-center justify-center gap-1.5">\r
        {BAR_HEIGHTS.map((height, index) => (\r
          <span\r
            key={index}\r
            className={\`w-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none \${\r
              phase === "listening"\r
                ? \`\${height} bg-blue-600\`\r
                : phase === "speaking"\r
                  ? \`\${height} bg-emerald-500\`\r
                  : phase === "thinking"\r
                    ? "h-3 bg-amber-400"\r
                    : "h-2 bg-slate-300"\r
            }\`}\r
          />\r
        ))}\r
      </div>\r
\r
      <p role="status" className="text-xs font-semibold text-slate-700">\r
        {PHASE_LABELS[phase]}\r
      </p>\r
\r
      <div className="min-h-10 w-full rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">\r
        {reply ?? transcript ?? "마이크를 눌러 질문해 보세요."}\r
      </div>\r
\r
      {active ? (\r
        <button\r
          type="button"\r
          onClick={onStop}\r
          className="rounded-full bg-rose-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-rose-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          대화 멈추기\r
        </button>\r
      ) : (\r
        <button\r
          type="button"\r
          onClick={onStart}\r
          className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          말하기 시작\r
        </button>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};