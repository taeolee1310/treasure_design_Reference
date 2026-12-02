var e=`import { ThumbsFeedback } from "@/shared/ui/patterns/thumbs-feedback/ThumbsFeedback";\r
\r
export function ThumbsFeedbackDemo() {\r
  return (\r
    <article className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">비밀번호를 바꾸려면</h3>\r
      <p className="text-sm text-slate-600">내 정보 → 보안에서 새 비밀번호를 두 번 입력하세요.</p>\r
      <ThumbsFeedback\r
        question="이 도움말이 도움이 됐나요?"\r
        yesLabel="네"\r
        noLabel="아니요"\r
        thanks="의견 고마워요"\r
        sendLabel="보내기"\r
        reasons={["정보가 틀려요", "설명이 어려워요", "찾던 내용이 아니에요"]}\r
        onSubmit={() => {}}\r
      />\r
    </article>\r
  );\r
}\r
`;export{e as default};