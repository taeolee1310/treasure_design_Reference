var e=`import { CopyLink } from "@/shared/ui/patterns/copy-link/CopyLink";\r
\r
export function CopyLinkDemo() {\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">팀 초대</h3>\r
      <p className="text-sm text-slate-600">링크를 받은 사람은 7일 안에 들어올 수 있어요.</p>\r
      <CopyLink\r
        label="초대 링크"\r
        url="https://atlas.example/i/7KQ2"\r
        copyLabel="복사"\r
        copiedLabel="링크를 복사했어요"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};