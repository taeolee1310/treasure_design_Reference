var e=`import { Reveal } from "@/shared/ui/patterns/scroll-reveal/Reveal";\r
\r
const PRODUCTS = [\r
  { name: "린넨 셔츠", price: "39,000원", tone: "from-amber-100 to-amber-200" },\r
  { name: "와이드 팬츠", price: "45,000원", tone: "from-sky-100 to-sky-200" },\r
  { name: "캔버스 백", price: "29,000원", tone: "from-emerald-100 to-emerald-200" },\r
  { name: "버킷 햇", price: "19,000원", tone: "from-rose-100 to-rose-200" },\r
];\r
\r
export function RevealDemo() {\r
  return (\r
    <section\r
      className="h-72 w-full max-w-xs overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-3"\r
      tabIndex={0}\r
      aria-label="봄 신상품"\r
    >\r
      <h3 className="text-base font-semibold text-slate-900">봄 신상품</h3>\r
      <p className="mb-24 text-xs text-slate-600">아래로 내려 보세요</p>\r
      <div className="grid gap-3">\r
        {PRODUCTS.map((product, index) => (\r
          <Reveal key={product.name} variant={index % 2 === 0 ? "fade-up" : "scale-in"}>\r
            <div className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">\r
              <span className={\`size-12 rounded-lg bg-gradient-to-br \${product.tone}\`} />\r
              <span className="text-sm">\r
                <b className="block text-slate-900">{product.name}</b>\r
                <span className="text-slate-600">{product.price}</span>\r
              </span>\r
            </div>\r
          </Reveal>\r
        ))}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};