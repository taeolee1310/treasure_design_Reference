var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
const FEED_ITEMS = [\r
  { tag: "요리 팁", title: "1분 계란말이 뒤집기" },\r
  { tag: "디자인", title: "버튼 여백 4px 규칙" },\r
  { tag: "여행", title: "교토 아침 산책 코스" },\r
] as const;\r
\r
function TikTokExample() {\r
  const [index, setIndex] = useState(0);\r
  const current = FEED_ITEMS[index] ?? FEED_ITEMS[0];\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">틱톡</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl bg-slate-950 p-3 text-white">\r
          <div>\r
            <span className="inline-block rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300">\r
              추천 · {current.tag}\r
            </span>\r
            <p className="mt-2 text-sm font-bold">{current.title}</p>\r
            <p className="mt-0.5 text-[11px] text-slate-400">\r
              {index + 1} / {FEED_ITEMS.length} · 다음 주제는 넘겨 봐야 알아요\r
            </p>\r
          </div>\r
          <button\r
            type="button"\r
            onClick={() => setIndex((prev) => (prev + 1) % FEED_ITEMS.length)}\r
            className="w-full cursor-pointer rounded-lg bg-white py-1.5 text-xs font-bold text-slate-950 hover:bg-slate-200"\r
          >\r
            다음 추천 보기\r
          </button>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {current.tag} · ‘{current.title}’ — 예상 못 한 새 주제가 기대감을 만들어요\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function VariableRewardDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="variable-reward"\r
      serviceLabel="틱톡 예시"\r
      serviceDemo={<TikTokExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "매번 같은 고정 보상",\r
            note: "결과가 완전히 예측되면 몇 번 만에 흥미가 식어요",\r
            content: (\r
              <DiffMark label="동일한 반복 결과">\r
                <p className="text-sm font-bold">출석 +10P</p>\r
                <p className="mt-1 text-xs text-slate-500">매일 같은 문구와 같은 결과</p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "예측 어려운 새 발견",\r
            note: "매번 다른 콘텐츠나 발견이 이어지면 다시 열어 보게 돼요. 멈춤 지점도 함께 두세요",\r
            content: (\r
              <DiffMark label="다양한 추천·새 발견">\r
                <p className="text-sm font-bold text-blue-800">오늘의 새로운 추천 도착</p>\r
                <p className="mt-1 text-xs text-slate-600">\r
                  요리 · 디자인 · 여행이 매번 다르게 등장\r
                </p>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};