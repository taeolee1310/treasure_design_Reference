var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
function KakaoBankPasteExample() {\r
  const [pasted, setPasted] = useState(false);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">카카오뱅크</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">\r
          <div className="space-y-1">\r
            <p className="text-[11px] text-slate-500">받는 계좌번호</p>\r
            <p className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-mono text-slate-900">\r
              {pasted ? "3333012345678" : "카카오 3333-01-2345678"}\r
            </p>\r
            {pasted ? (\r
              <p className="text-[11px] font-medium text-emerald-700">\r
                하이픈과 문자를 빼고 계좌번호만 인식했어요\r
              </p>\r
            ) : null}\r
          </div>\r
          <button\r
            type="button"\r
            onClick={() => setPasted((value) => !value)}\r
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-[11px] font-medium text-white hover:bg-slate-800"\r
          >\r
            {pasted ? "원본 문자열 보기" : "계좌번호 붙여넣기"}\r
          </button>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {pasted\r
          ? "복사한 문구에 하이픈·공백이 섞여 있어도 오류 없이 계좌번호만 자동으로 정리해요"\r
          : "계좌번호 붙여넣기를 눌러 유연한 입력 정리를 확인해 보세요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function PostelsLawDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="postels-law"\r
      serviceLabel="카카오뱅크 예시"\r
      serviceDemo={<KakaoBankPasteExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "엄격한 입력 거절",\r
            note: "하이픈이나 공백만 넣어도 오류를 띄워 사용자가 다시 고쳐야 해요",\r
            content: (\r
              <DiffMark label="형식이 조금만 달라도 오류">\r
                <div className="space-y-1 text-xs">\r
                  <p className="rounded border border-rose-300 bg-white px-2 py-1 font-mono text-slate-800">\r
                    010-1234-5678\r
                  </p>\r
                  <p className="text-[11px] text-rose-700">숫자만 입력해 주세요 (하이픈 불가)</p>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "유연하게 받아 정규화",\r
            note: "다양한 입력을 너그럽게 받고 시스템이 표준 형식으로 정리해요",\r
            content: (\r
              <DiffMark label="하이픈·공백 자동 정리">\r
                <div className="space-y-1 text-xs">\r
                  <p className="rounded border border-emerald-300 bg-white px-2 py-1 font-mono text-slate-800">\r
                    010-1234-5678\r
                  </p>\r
                  <p className="text-[11px] text-emerald-700">저장 형식: 01012345678 (자동 정리)</p>\r
                </div>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};