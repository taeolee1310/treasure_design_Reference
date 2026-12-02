var e=`import { useState } from "react";\r
\r
import { CollapsiblePanel } from "@/shared/ui/patterns/collapsible-panel/CollapsiblePanel";\r
\r
export function CollapsiblePanelDemo() {\r
  const [open, setOpen] = useState(true);\r
\r
  return (\r
    <div className="flex h-56 w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-50">\r
      <main className="grid flex-1 place-items-center p-4">\r
        <div className="grid h-24 w-32 place-items-center rounded-lg bg-white text-xs text-slate-500 shadow-sm">\r
          캔버스\r
        </div>\r
      </main>\r
      <CollapsiblePanel\r
        title="속성"\r
        open={open}\r
        onOpenChange={setOpen}\r
        collapseLabel="속성 패널 접기"\r
        expandLabel="속성 패널 펼치기"\r
      >\r
        <dl className="space-y-2 text-xs">\r
          <div className="flex justify-between">\r
            <dt className="text-slate-500">너비</dt>\r
            <dd>128</dd>\r
          </div>\r
          <div className="flex justify-between">\r
            <dt className="text-slate-500">높이</dt>\r
            <dd>96</dd>\r
          </div>\r
          <div className="flex justify-between">\r
            <dt className="text-slate-500">모서리</dt>\r
            <dd>8</dd>\r
          </div>\r
        </dl>\r
      </CollapsiblePanel>\r
    </div>\r
  );\r
}\r
`;export{e as default};