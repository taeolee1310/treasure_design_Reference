var e=`import { useState } from "react";\r
\r
import {\r
  ConceptCompare,\r
  DiffMark,\r
  ExampleCompareTabs,\r
} from "@/entities/pattern/catalog/ConceptCompare";\r
\r
const FILES = ["여행 사진.zip", "발표 자료.pdf", "계약서.pdf"] as const;\r
\r
function DropboxExample() {\r
  const [savedCount, setSavedCount] = useState(1);\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">드롭박스</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <div>\r
            <div className="flex items-center justify-between text-xs">\r
              <span className="font-bold text-slate-900">내 저장소 (무료 2GB)</span>\r
              <span className="font-semibold text-blue-700 tabular-nums">\r
                {savedCount}개 보관 중\r
              </span>\r
            </div>\r
            <ul className="mt-1.5 space-y-1 text-[11px] text-slate-700">\r
              {FILES.slice(0, savedCount).map((file) => (\r
                <li key={file} className="rounded bg-white px-2 py-0.5 shadow-2xs">\r
                  {file}\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
          <div className="flex gap-1.5">\r
            <button\r
              type="button"\r
              disabled={savedCount >= FILES.length}\r
              onClick={() => setSavedCount((count) => Math.min(FILES.length, count + 1))}\r
              className="flex-1 cursor-pointer rounded-lg bg-blue-600 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"\r
            >\r
              내 파일 올리기\r
            </button>\r
            {savedCount > 1 ? (\r
              <button\r
                type="button"\r
                onClick={() => setSavedCount(1)}\r
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100"\r
              >\r
                초기화\r
              </button>\r
            ) : null}\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {savedCount === 1\r
          ? "내 파일이 하나둘 쌓일수록 ‘내 저장소’라는 애착이 커져요"\r
          : \`내 파일 \${savedCount}개가 담긴 공간은 빈 공간보다 훨씬 소중하게 느껴져요\`}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function EndowmentEffectDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="endowment-effect"\r
      serviceLabel="드롭박스 예시"\r
      serviceDemo={<DropboxExample />}\r
      compareDemo={\r
        <ConceptCompare\r
          tone="compare"\r
          left={{\r
            label: "비어 있는 체험 공간",\r
            note: "내 기록이 없으면 다른 서비스로 옮겨도 아쉬움이 없어요",\r
            content: (\r
              <DiffMark label="소유감 형성 전">\r
                <p className="text-sm font-bold">체험 공간 (0개)</p>\r
                <p className="mt-1 text-xs text-slate-500">샘플 데이터만 둘러보는 상태</p>\r
              </DiffMark>\r
            ),\r
          }}\r
          right={{\r
            label: "내 기록이 쌓인 공간",\r
            note: "내 파일과 설정이 쌓이면 가치를 더 크게 느끼지만, 내보내기는 늘 자유로워야 해요",\r
            content: (\r
              <DiffMark label="내 데이터로 소유감 형성">\r
                <p className="text-sm font-bold text-blue-800">내 보관함 (3개 저장됨)</p>\r
                <p className="mt-1 text-xs text-slate-600">사진·문서가 담긴 나만의 공간</p>\r
              </DiffMark>\r
            ),\r
          }}\r
        />\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};