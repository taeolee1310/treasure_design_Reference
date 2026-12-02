var e=`import { Marquee } from "@/shared/ui/patterns/marquee/Marquee";\r
\r
const PERKS = ["무료 배송", "오늘 출발", "30일 반품", "적립 5%"];\r
\r
export function MarqueeDemo() {\r
  return (\r
    <section className="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white">\r
      <div className="bg-slate-900 px-3 py-2 text-sm text-white">\r
        <Marquee\r
          label="혜택"\r
          duration={12}\r
          pauseLabel="멈추기"\r
          playLabel="재생"\r
          items={PERKS.map((perk) => (\r
            <span key={perk} className="flex items-center gap-2">\r
              <span aria-hidden="true" className="size-1 rounded-full bg-amber-300" />\r
              {perk}\r
            </span>\r
          ))}\r
        />\r
      </div>\r
      <div className="p-4">\r
        <span className="block h-24 rounded-xl bg-gradient-to-br from-sky-100 to-sky-200" />\r
        <p className="mt-2 text-sm font-semibold text-slate-900">린넨 셔츠</p>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};