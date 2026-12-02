var e=`import { useRef, useState } from "react";\r
\r
import { Fab } from "@/shared/ui/patterns/fab/Fab";\r
\r
const MAILS = Array.from({ length: 12 }, (_, index) => \`받은 메일 \${index + 1}\`);\r
\r
export function FabDemo() {\r
  const [extended, setExtended] = useState(true);\r
  const [composing, setComposing] = useState(false);\r
  const lastTopRef = useRef(0);\r
\r
  return (\r
    <div className="relative h-72 w-full max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <ul\r
        aria-label="받은 메일함"\r
        tabIndex={0}\r
        onScroll={(event) => {\r
          // Shrink while scrolling down, grow back when scrolling up.\r
          const top = event.currentTarget.scrollTop;\r
          setExtended(top < lastTopRef.current || top < 8);\r
          lastTopRef.current = top;\r
        }}\r
        className="h-full divide-y divide-slate-100 overflow-y-auto pb-20 text-sm focus:outline-none"\r
      >\r
        {MAILS.map((mail) => (\r
          <li key={mail} className="px-4 py-3 text-slate-700">\r
            {mail}\r
          </li>\r
        ))}\r
      </ul>\r
      <Fab\r
        label="새 메일"\r
        extended={extended}\r
        onClick={() => setComposing(true)}\r
        className="absolute right-4 bottom-4"\r
        icon={\r
          <svg\r
            viewBox="0 0 20 20"\r
            fill="none"\r
            stroke="currentColor"\r
            strokeWidth="2"\r
            strokeLinecap="round"\r
          >\r
            <path d="M10 4v12M4 10h12" />\r
          </svg>\r
        }\r
      />\r
      <p\r
        role="status"\r
        className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-3 py-1 text-xs text-white empty:hidden"\r
      >\r
        {composing ? "새 메일을 쓰고 있어요" : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};