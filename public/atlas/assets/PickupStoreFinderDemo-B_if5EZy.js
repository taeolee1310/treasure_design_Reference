var e=`import { PickupStoreFinder } from "@/shared/ui/patterns/pickup-store-finder/PickupStoreFinder";\r
\r
const ITEMS = [\r
  { id: "tumbler", name: "텀블러", quantity: 1 },\r
  { id: "mug", name: "머그컵", quantity: 1 },\r
];\r
\r
const STORES = [\r
  { id: "seongsu", name: "성수점", x: 30, y: 35, stock: { tumbler: 3, mug: 1 } },\r
  { id: "konkuk", name: "건대점", x: 75, y: 30, stock: { tumbler: 2, mug: 4 } },\r
  { id: "wangsimni", name: "왕십리점", x: 35, y: 78, stock: { tumbler: 0, mug: 5 } },\r
];\r
\r
export function PickupStoreFinderDemo() {\r
  return (\r
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">\r
      <h3 className="font-semibold text-slate-900">매장 픽업</h3>\r
      <PickupStoreFinder\r
        items={ITEMS}\r
        stores={STORES}\r
        initialStoreId="seongsu"\r
        labels={{\r
          cart: "장바구니",\r
          map: "픽업 매장 지도",\r
          stores: "픽업 매장",\r
          allAvailable: "모두 픽업 가능",\r
          shortage: (item, missing) => \`\${item} \${missing}개 부족\`,\r
          increase: (item) => \`\${item} 수량 늘리기\`,\r
          decrease: (item) => \`\${item} 수량 줄이기\`,\r
          status: (store, reasons) =>\r
            reasons.length === 0\r
              ? \`\${store}에서 픽업해요\`\r
              : \`\${store}: \${reasons.join(", ")} · 다른 매장을 고르세요\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};