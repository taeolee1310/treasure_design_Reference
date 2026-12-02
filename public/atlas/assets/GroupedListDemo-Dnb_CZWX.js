var e=`import { GroupedList } from "@/shared/ui/patterns/grouped-list/GroupedList";\r
\r
const GROUPS = [\r
  { title: "ㄱ", items: ["강민지", "고은우", "김하늘", "김서연"] },\r
  { title: "ㄴ", items: ["나유진", "남도현"] },\r
  { title: "ㅂ", items: ["박서준", "백지호", "변하린"] },\r
  { title: "ㅇ", items: ["윤채원", "이도윤", "임서아"] },\r
  { title: "ㅊ", items: ["최유나", "추민재"] },\r
] as const;\r
\r
export function GroupedListDemo() {\r
  return (\r
    <div className="w-full max-w-xs">\r
      <GroupedList label="연락처" groups={GROUPS} height={260} />\r
    </div>\r
  );\r
}\r
`;export{e as default};