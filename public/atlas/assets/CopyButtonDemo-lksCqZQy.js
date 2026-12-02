var e=`import { CopyButton } from "@/shared/ui/patterns/copy-button/CopyButton";\r
\r
const LINK = "https://atlas.example/invite/7KQ2";\r
\r
export function CopyButtonDemo() {\r
  return (\r
    <div className="w-full max-w-xs">\r
      <label htmlFor="invite-link" className="text-sm font-medium text-slate-800">\r
        초대 링크\r
      </label>\r
      <div className="mt-1.5 flex gap-2">\r
        <input\r
          id="invite-link"\r
          readOnly\r
          value={LINK}\r
          onFocus={(event) => event.target.select()}\r
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-700"\r
        />\r
        <CopyButton text={LINK} label="복사" copiedLabel="복사됨" failedLabel="복사하지 못했어요" />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};