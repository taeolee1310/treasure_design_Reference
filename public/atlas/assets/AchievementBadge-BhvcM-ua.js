var e=`import type { ReactNode } from "react";\r
\r
export interface AchievementBadgeProps {\r
  readonly title: string;\r
  readonly icon: ReactNode;\r
  readonly progress: number;\r
  readonly goal: number;\r
  /** e.g. "11월 3일 획득". */\r
  readonly earnedOn?: string;\r
  readonly lockedLabel?: string;\r
}\r
\r
/**\r
 * Badge that shows how close a locked goal is (progress / goal) and turns colored when\r
 * earned, with the date. Locked badges stay readable and say what is left, instead of\r
 * hiding the goal.\r
 */\r
export function AchievementBadge({\r
  title,\r
  icon,\r
  progress,\r
  goal,\r
  earnedOn,\r
  lockedLabel = "잠김",\r
}: AchievementBadgeProps) {\r
  const earned = progress >= goal;\r
  return (\r
    <figure className="grid justify-items-center gap-1.5 text-center">\r
      <span\r
        aria-hidden="true"\r
        className={\`relative grid size-14 place-items-center rounded-full text-2xl \${earned ? "bg-amber-300 text-amber-900 shadow-inner" : "bg-slate-100 text-slate-400"}\`}\r
      >\r
        {icon}\r
        {earned ? null : (\r
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">\r
            <circle\r
              cx="18"\r
              cy="18"\r
              r="16"\r
              fill="none"\r
              stroke="currentColor"\r
              strokeWidth="3"\r
              className="text-slate-200"\r
            />\r
            <circle\r
              cx="18"\r
              cy="18"\r
              r="16"\r
              fill="none"\r
              stroke="currentColor"\r
              strokeWidth="3"\r
              pathLength={100}\r
              strokeDasharray={\`\${(progress / goal) * 100} 100\`}\r
              className="text-amber-400"\r
            />\r
          </svg>\r
        )}\r
      </span>\r
      <figcaption className="text-xs">\r
        <span className={\`block font-semibold \${earned ? "text-slate-900" : "text-slate-500"}\`}>\r
          {title}\r
        </span>\r
        <span className="block text-slate-500 tabular-nums">\r
          {earned ? earnedOn : \`\${progress}/\${goal}\`}\r
          {earned ? null : <span className="sr-only"> {lockedLabel}</span>}\r
        </span>\r
      </figcaption>\r
    </figure>\r
  );\r
}\r
`;export{e as default};