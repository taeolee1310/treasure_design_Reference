var e=`import { FloatingLabelInput } from "@/shared/ui/patterns/floating-label/FloatingLabelInput";\r
\r
export function FloatingLabelDemo() {\r
  return (\r
    <form className="w-full max-w-xs space-y-3" onSubmit={(event) => event.preventDefault()}>\r
      <FloatingLabelInput label="이메일" type="email" autoComplete="email" />\r
      <FloatingLabelInput label="이름" autoComplete="name" />\r
    </form>\r
  );\r
}\r
`;export{e as default};