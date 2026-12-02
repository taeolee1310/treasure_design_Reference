var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";\r
\r
export function PreCheckedOptInDemo() {\r
  return (\r
    <ConceptCompare\r
      tone="dark-pattern"\r
      left={{\r
        label: "다크 패턴",\r
        note: "마케팅 동의가 미리 켜져 있어요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">회원가입</p>\r
            <label className="mt-2.5 flex items-center gap-2 text-sm">\r
              <input type="checkbox" defaultChecked /> [필수] 이용약관 동의\r
            </label>\r
            <DiffMark label="선택 표시 없이 미리 체크" className="mt-1.5">\r
              <label className="flex items-center gap-2 text-sm">\r
                <input type="checkbox" defaultChecked /> 마케팅 문자 받기\r
              </label>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
      right={{\r
        label: "바른 방법",\r
        note: "선택 동의는 직접 켜게 해요",\r
        content: (\r
          <>\r
            <p className="text-sm font-bold">회원가입</p>\r
            <label className="mt-2.5 flex items-center gap-2 text-sm">\r
              <input type="checkbox" /> [필수] 이용약관 동의\r
            </label>\r
            <DiffMark label="[선택] 표기·체크 해제" className="mt-1.5">\r
              <label className="flex items-center gap-2 text-sm">\r
                <input type="checkbox" /> [선택] 마케팅 문자 받기\r
              </label>\r
            </DiffMark>\r
          </>\r
        ),\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};