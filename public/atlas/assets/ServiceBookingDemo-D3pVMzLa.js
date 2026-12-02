var e=`import { ServiceBooking } from "@/shared/ui/patterns/service-booking/ServiceBooking";\r
\r
const SERVICES = [\r
  { id: "cut", label: "커트", minutes: 30 },\r
  { id: "color", label: "염색", minutes: 90 },\r
  { id: "perm", label: "펌", minutes: 120 },\r
];\r
\r
// 지수 is booked 15:00–16:00; 민호 13:00–14:00.\r
const STAFF = [\r
  { id: "jisu", name: "지수", serviceIds: ["cut", "color"], busy: [[900, 960]] as const },\r
  { id: "minho", name: "민호", serviceIds: ["cut", "perm"], busy: [[780, 840]] as const },\r
];\r
\r
const SLOTS = ["13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];\r
\r
export function ServiceBookingDemo() {\r
  return (\r
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">\r
      <h3 className="font-semibold text-slate-900">성수 헤어 · 12월 12일 (토)</h3>\r
      <ServiceBooking\r
        services={SERVICES}\r
        staff={STAFF}\r
        slots={SLOTS}\r
        closesAt={19 * 60}\r
        initial={{ serviceId: "cut", staffId: "jisu", time: "14:00" }}\r
        labels={{\r
          service: "시술",\r
          serviceOption: (service) => \`\${service.label} \${service.minutes}분\`,\r
          staff: "담당자",\r
          time: "시작 시간",\r
          next: "다음 가능",\r
          book: "예약하기",\r
          chooseTime: "시간을 고르세요",\r
          timeCleared: (time, minutes, nextTime) =>\r
            \`\${time}부터 \${minutes}분이 비어 있지 않아 시간을 풀었어요\${nextTime ? \`. 다음 가능 시간은 \${nextTime}예요\` : ""}\`,\r
          staffCleared: (name, service) => \`\${name} 님은 \${service}를 하지 않아 담당자를 풀었어요\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};