var e=`import { BeforeAfterSlider } from "@/shared/ui/patterns/before-after-slider/BeforeAfterSlider";\r
\r
function Room({ edited }: { readonly edited: boolean }) {\r
  return (\r
    <div className={\`relative size-full \${edited ? "bg-amber-50" : "bg-slate-300"}\`}>\r
      <span\r
        className={\`absolute right-6 bottom-0 left-6 h-1/3 rounded-t-xl \${edited ? "bg-emerald-600" : "bg-slate-500"}\`}\r
      />\r
      <span\r
        className={\`absolute top-6 left-8 size-12 rounded-full \${edited ? "bg-amber-300" : "bg-slate-400"}\`}\r
      />\r
      <span\r
        className={\`absolute top-8 right-8 h-16 w-20 rounded \${edited ? "bg-sky-300" : "bg-slate-400"}\`}\r
      />\r
    </div>\r
  );\r
}\r
\r
export function BeforeAfterSliderDemo() {\r
  return (\r
    <div className="w-full max-w-xs">\r
      <BeforeAfterSlider\r
        label="보정 전후 비교"\r
        beforeLabel="보정 전"\r
        afterLabel="보정 후"\r
        before={<Room edited={false} />}\r
        after={<Room edited />}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};