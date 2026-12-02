var e=`import { Tabs } from "@/shared/ui/patterns/tabs/Tabs";\r
\r
export function TabsDemo() {\r
  return (\r
    <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-4">\r
      <Tabs\r
        label="상품 정보"\r
        items={[\r
          {\r
            id: "detail",\r
            label: "상세 정보",\r
            content: (\r
              <p className="text-sm leading-6 text-slate-600">\r
                스테인리스 바스켓, 용량 5.5L, 최대 200℃까지 설정할 수 있어요.\r
              </p>\r
            ),\r
          },\r
          {\r
            id: "reviews",\r
            label: "리뷰 128",\r
            content: (\r
              <p className="text-sm leading-6 text-slate-600">\r
                ★ 4.7 · "세척이 쉬워요", "소음이 작아요"\r
              </p>\r
            ),\r
          },\r
          {\r
            id: "shipping",\r
            label: "배송/교환",\r
            content: (\r
              <p className="text-sm leading-6 text-slate-600">\r
                오늘 오후 2시 전 주문 시 내일 도착해요. 30일 안에 무료로 교환할 수 있어요.\r
              </p>\r
            ),\r
          },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};