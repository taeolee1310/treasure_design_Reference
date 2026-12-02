var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffInline,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function AmazonPrimeExample() {\r
  const [step, setStep] = useState<"member" | "confirm" | "kept">("member");\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">아마존 프라임</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        {step === "member" ? (\r
          <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
            <div>\r
              <p className="text-xs font-bold text-slate-900">Prime 멤버십 이용 중</p>\r
              <p className="mt-1 text-[11px] text-slate-600">\r
                무료 익일 배송 · Prime Video 이용 중\r
              </p>\r
            </div>\r
            <button\r
              type="button"\r
              onClick={() => setStep("confirm")}\r
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"\r
            >\r
              멤버십 해지 진행\r
            </button>\r
          </div>\r
        ) : step === "confirm" ? (\r
          <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-amber-200 bg-amber-50/70 p-3">\r
            <div>\r
              <p className="text-xs font-bold text-slate-900">해지하면 아래 혜택이 사라져요</p>\r
              <ul className="mt-1 space-y-0.5 text-[11px] text-amber-900">\r
                <li>• 무료 익일 배송 혜택 종료</li>\r
                <li>• Prime Video 시청 권한 종료</li>\r
              </ul>\r
            </div>\r
            <div className="grid grid-cols-2 gap-1.5">\r
              <button\r
                type="button"\r
                onClick={() => setStep("kept")}\r
                className="cursor-pointer rounded-lg bg-amber-400 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"\r
              >\r
                혜택 유지하기\r
              </button>\r
              <button\r
                type="button"\r
                onClick={() => setStep("member")}\r
                className="cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-xs text-slate-700 hover:bg-slate-50"\r
              >\r
                처음으로\r
              </button>\r
            </div>\r
          </div>\r
        ) : (\r
          <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-3">\r
            <div>\r
              <p className="text-xs font-bold text-emerald-900">멤버십 혜택을 계속 유지해요</p>\r
              <p className="mt-1 text-[11px] text-emerald-800">\r
                무료 익일 배송과 Prime Video가 그대로 유지돼요\r
              </p>\r
            </div>\r
            <button\r
              type="button"\r
              onClick={() => setStep("member")}\r
              className="w-full cursor-pointer rounded-lg border border-emerald-300 bg-white py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"\r
            >\r
              다시 보기\r
            </button>\r
          </div>\r
        )}\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {step === "member"\r
          ? "해지 버튼을 눌러 잃게 되는 혜택 안내를 확인해 보세요"\r
          : step === "confirm"\r
            ? "사라지는 혜택을 먼저 보여 주면 해지를 다시 고민하게 돼요"\r
            : "잃게 될 혜택을 확인한 뒤 멤버십을 유지했어요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function LossAversionDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="loss-aversion"\r
      serviceLabel="아마존 프라임 예시"\r
      serviceDemo={<AmazonPrimeExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "이득으로 말하기",\r
            note: "받는 이득으로 말하면 부담 없이 읽혀요",\r
            content: (\r
              <DiffMark label="얻는 혜택 중심 표현">\r
                <p className="text-sm leading-relaxed font-semibold">\r
                  오늘 <DiffInline>가입하면</DiffInline> 5,000원 쿠폰을{" "}\r
                  <DiffInline>받아요</DiffInline>\r
                </p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "손실로 말하기",\r
            note: "같은 쿠폰도 잃는다고 하면 더 크게 느껴져요. 압박하지 않게 쓰세요",\r
            content: (\r
              <DiffMark label="놓치는 손실 중심 표현">\r
                <p className="text-sm leading-relaxed font-semibold">\r
                  오늘 <DiffInline>가입하지 않으면</DiffInline> 5,000원 쿠폰이{" "}\r
                  <DiffInline>사라져요</DiffInline>\r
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