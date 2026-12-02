var e=`import { SubscribeAndSave } from "@/shared/ui/patterns/subscribe-and-save/SubscribeAndSave";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];\r
\r
export function SubscribeAndSaveDemo() {\r
  return (\r
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-sm font-semibold text-slate-900">성수 로스터리 원두 500g</h3>\r
      <SubscribeAndSave\r
        price={18000}\r
        discountRate={10}\r
        intervals={[1, 2, 4]}\r
        initialWeeks={2}\r
        firstDelivery="2026-12-03"\r
        labels={{\r
          once: "한 번 구매",\r
          subscribe: "정기 배송",\r
          discount: (rate) => \`\${rate}% 할인\`,\r
          every: "배송 주기",\r
          weeks: (weeks) => \`\${weeks}주\`,\r
          dateText: ({ month, day, weekday }) => \`\${month}월 \${day}일 (\${WEEKDAYS[weekday]})\`,\r
          schedule: (dates) => \`다음 배송 \${dates.join(", ")}\`,\r
          perFourWeeks: (total) => \`4주에 \${total}\`,\r
          terms: "배송 3일 전까지 건너뛰거나 해지할 수 있어요",\r
          buyOnce: (price) => \`구매하기 · \${price}\`,\r
          start: (price) => \`정기 배송 시작 · \${price}\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};