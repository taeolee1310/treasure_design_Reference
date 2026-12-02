var e=`import { Minimap } from "@/shared/ui/patterns/minimap/Minimap";\r
\r
const NODES = [\r
  { id: "cart", label: "장바구니", x: 40, y: 60, width: 120, height: 44 },\r
  { id: "order", label: "주문서", x: 220, y: 60, width: 120, height: 44 },\r
  { id: "pay", label: "결제", x: 400, y: 60, width: 120, height: 44 },\r
  { id: "done", label: "완료", x: 580, y: 60, width: 120, height: 44 },\r
  { id: "refund", label: "환불 처리", x: 520, y: 400, width: 140, height: 44 },\r
];\r
\r
const EDGES = [\r
  ["cart", "order"],\r
  ["order", "pay"],\r
  ["pay", "done"],\r
  ["done", "refund"],\r
] as const;\r
\r
export function MinimapDemo() {\r
  return (\r
    <section className="space-y-2">\r
      <h3 className="text-base font-semibold text-slate-900">주문 흐름도</h3>\r
      <Minimap\r
        canvasSize={{ width: 900, height: 560 }}\r
        viewSize={{ width: 320, height: 200 }}\r
        nodes={NODES}\r
        edges={EDGES}\r
        initialZoom={0.6}\r
        labels={{\r
          canvas: "주문 흐름도",\r
          minimap: "미니맵",\r
          viewport: "보이는 영역. 화살표 키로 이동",\r
          zoomIn: "확대",\r
          zoomOut: "축소",\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};