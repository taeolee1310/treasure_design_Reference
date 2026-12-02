var e=`import { Popover } from "@/shared/ui/patterns/popover/Popover";\r
\r
export function PopoverDemo() {\r
  return (\r
    <div className="flex flex-col items-center gap-2 pb-32">\r
      <p className="text-sm text-slate-700">\r
        이번 달 예상 요금 <strong className="font-semibold">12,400원</strong>\r
      </p>\r
      <Popover trigger="요금 계산 방식" title="요금은 이렇게 계산돼요">\r
        <ul className="list-disc space-y-1 pl-4">\r
          <li>기본료 9,900원</li>\r
          <li>추가 사용량 1GB당 500원</li>\r
        </ul>\r
        <button\r
          type="button"\r
          className="mt-2 font-medium text-slate-900 underline underline-offset-2 hover:text-slate-600"\r
        >\r
          요금제 바꾸기\r
        </button>\r
      </Popover>\r
    </div>\r
  );\r
}\r
`;export{e as default};