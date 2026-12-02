var e=`import { useId, useState } from "react";\r
\r
export interface LowestPriceLabelProps {\r
  /** e.g. "최근 30일 최저가". */\r
  readonly label: string;\r
  /** How it was checked: period and scope. */\r
  readonly basis: readonly string[];\r
  readonly basisLabel?: string;\r
}\r
\r
/**\r
 * "Lowest price" claim that always comes with its basis (period, which sellers) one\r
 * tap away, so the claim can be checked instead of taken on trust.\r
 */\r
export function LowestPriceLabel({\r
  label,\r
  basis,\r
  basisLabel = "기준 보기",\r
}: LowestPriceLabelProps) {\r
  const id = useId();\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <div className="grid gap-1">\r
      <p className="flex items-center gap-2">\r
        <span className="rounded bg-blue-600 px-1.5 py-0.5 text-xs font-semibold text-white">\r
          {label}\r
        </span>\r
        <button\r
          type="button"\r
          aria-expanded={open}\r
          aria-controls={id}\r
          onClick={() => setOpen((value) => !value)}\r
          className="text-xs text-slate-600 underline underline-offset-2"\r
        >\r
          {basisLabel}\r
        </button>\r
      </p>\r
      <ul\r
        id={id}\r
        hidden={!open}\r
        className="grid gap-0.5 rounded-lg bg-slate-50 p-2 text-xs text-slate-700"\r
      >\r
        {basis.map((line) => (\r
          <li key={line}>{line}</li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};