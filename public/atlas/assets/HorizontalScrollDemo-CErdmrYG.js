var e=`import { HorizontalScroll } from "@/shared/ui/patterns/horizontal-scroll/HorizontalScroll";\r
\r
const PRODUCTS = [\r
  { name: "린넨 셔츠", price: "39,000원", tone: "bg-amber-100" },\r
  { name: "캔버스 백", price: "24,000원", tone: "bg-sky-100" },\r
  { name: "머그컵", price: "12,000원", tone: "bg-rose-100" },\r
  { name: "노트 세트", price: "9,000원", tone: "bg-emerald-100" },\r
  { name: "향초", price: "18,000원", tone: "bg-violet-100" },\r
  { name: "우산", price: "21,000원", tone: "bg-slate-200" },\r
] as const;\r
\r
export function HorizontalScrollDemo() {\r
  return (\r
    <div className="w-full max-w-sm">\r
      <HorizontalScroll label="오늘의 추천" prevLabel="이전 상품" nextLabel="다음 상품">\r
        {PRODUCTS.map((product) => (\r
          <article\r
            key={product.name}\r
            className="w-32 shrink-0 snap-start rounded-xl border border-slate-200 bg-white p-2"\r
          >\r
            <div aria-hidden="true" className={\`h-20 rounded-lg \${product.tone}\`} />\r
            <p className="mt-2 text-sm font-medium text-slate-900">{product.name}</p>\r
            <p className="text-xs text-slate-500">{product.price}</p>\r
          </article>\r
        ))}\r
      </HorizontalScroll>\r
    </div>\r
  );\r
}\r
`;export{e as default};