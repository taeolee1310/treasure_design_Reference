var e=`export function Spinner({ label }: { readonly label: string }) {\r
  return (\r
    <span role="status" className="inline-flex items-center gap-2 text-sm text-slate-700">\r
      <span\r
        aria-hidden="true"\r
        className="size-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none"\r
      />\r
      {label}\r
    </span>\r
  );\r
}\r
`;export{e as default};