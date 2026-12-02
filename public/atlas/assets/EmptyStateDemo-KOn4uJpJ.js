var e=`import { useState } from "react";\r
\r
import { EmptyState } from "@/shared/ui/patterns/empty-state/EmptyState";\r
\r
export function EmptyStateDemo() {\r
  const [projects, setProjects] = useState<readonly string[]>([]);\r
\r
  if (projects.length === 0) {\r
    return (\r
      <div className="w-full max-w-sm">\r
        <EmptyState\r
          icon={\r
            <svg\r
              viewBox="0 0 24 24"\r
              fill="none"\r
              stroke="currentColor"\r
              strokeWidth={1.8}\r
              className="size-6"\r
            >\r
              <path\r
                strokeLinecap="round"\r
                strokeLinejoin="round"\r
                d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9Z"\r
              />\r
            </svg>\r
          }\r
          title="아직 프로젝트가 없어요"\r
          description="첫 프로젝트를 만들고 팀원을 초대해 보세요."\r
          action={\r
            <button\r
              type="button"\r
              onClick={() => setProjects(["새 프로젝트"])}\r
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
            >\r
              프로젝트 만들기\r
            </button>\r
          }\r
        />\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-3">\r
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">\r
        {projects.map((project) => (\r
          <li key={project} className="px-4 py-3 text-sm font-medium text-slate-800">\r
            {project}\r
          </li>\r
        ))}\r
      </ul>\r
      <button\r
        type="button"\r
        onClick={() => setProjects([])}\r
        className="w-full text-center text-xs text-slate-500 underline underline-offset-2"\r
      >\r
        빈 상태로 되돌리기\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};