var e=`import { useState } from "react";\r
import { ThemeSwitcher, type ThemeChoice } from "@/shared/ui/patterns/theme-switcher/ThemeSwitcher";\r
\r
export function ThemeSwitcherDemo() {\r
  const [theme, setTheme] = useState<ThemeChoice>("system");\r
  const dark = theme === "dark";\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <ThemeSwitcher\r
        value={theme}\r
        onChange={setTheme}\r
        systemTheme="light"\r
        labels={{\r
          legend: "화면 모드",\r
          system: "시스템 설정",\r
          light: "라이트",\r
          dark: "다크",\r
          now: (name) => \`지금은 \${name}\`,\r
        }}\r
      />\r
      <div\r
        aria-live="polite"\r
        className={\`rounded-xl p-3 text-sm transition-colors \${dark ? "bg-slate-900 text-slate-100" : "bg-slate-50 text-slate-800"}\`}\r
      >\r
        <p className="font-semibold">미리 보기</p>\r
        <p className={dark ? "text-slate-400" : "text-slate-500"}>\r
          {dark ? "다크 모드로 보여요" : "라이트 모드로 보여요"}\r
        </p>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};