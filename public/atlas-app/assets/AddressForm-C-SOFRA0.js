var e=`import { useId, useRef, useState, type FormEvent } from "react";\r
\r
export interface AddressResult {\r
  readonly zip: string;\r
  readonly road: string;\r
}\r
\r
export interface AddressFormLabels {\r
  readonly search: string;\r
  readonly searchButton: string;\r
  readonly noResults: string;\r
  /** Button under "no results" that switches to typing the address by hand. */\r
  readonly manualEntry: string;\r
  readonly road: string;\r
  readonly zip: string;\r
  readonly picked: string;\r
  readonly detail: string;\r
  readonly makeDefault: string;\r
  readonly save: string;\r
}\r
\r
export interface AddressFormProps {\r
  readonly searchAddress: (query: string) => readonly AddressResult[];\r
  readonly onSave: (address: AddressResult & { detail: string; isDefault: boolean }) => void;\r
  readonly searchPlaceholder?: string;\r
  readonly detailPlaceholder?: string;\r
  readonly labels?: AddressFormLabels;\r
}\r
\r
const DEFAULT_LABELS: AddressFormLabels = {\r
  search: "주소 검색",\r
  searchButton: "검색",\r
  noResults: "찾는 주소가 없어요. 도로명이나 건물 이름으로 찾아보세요",\r
  manualEntry: "직접 입력하기",\r
  road: "주소",\r
  zip: "우편번호",\r
  picked: "선택한 주소",\r
  detail: "상세 주소",\r
  makeDefault: "기본 배송지로 저장",\r
  save: "배송지 저장",\r
};\r
\r
const field =\r
  "block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400";\r
\r
/**\r
 * Delivery address entry: search a road or building name, pick the matching address\r
 * from the list, then type only the detail part. Picking moves focus to the detail\r
 * field so the next step is obvious. When the search finds nothing, people can switch to\r
 * typing the address themselves instead of being stuck at the search.\r
 */\r
export function AddressForm({\r
  searchAddress,\r
  onSave,\r
  searchPlaceholder,\r
  detailPlaceholder,\r
  labels = DEFAULT_LABELS,\r
}: AddressFormProps) {\r
  const id = useId();\r
  const detailRef = useRef<HTMLInputElement>(null);\r
  const roadRef = useRef<HTMLInputElement>(null);\r
  const [query, setQuery] = useState("");\r
  const [results, setResults] = useState<readonly AddressResult[] | null>(null);\r
  const [picked, setPicked] = useState<AddressResult | null>(null);\r
  const [manual, setManual] = useState(false);\r
  const [manualAddress, setManualAddress] = useState<AddressResult>({ zip: "", road: "" });\r
  const address = picked ?? (manual ? manualAddress : null);\r
  const [detail, setDetail] = useState("");\r
  const [isDefault, setIsDefault] = useState(true);\r
\r
  function handleSearch(event: FormEvent) {\r
    event.preventDefault();\r
    setResults(searchAddress(query.trim()));\r
    setManual(false);\r
  }\r
\r
  return (\r
    <div className="grid gap-3 text-sm">\r
      <form role="search" onSubmit={handleSearch} className="grid gap-1">\r
        <label htmlFor={\`\${id}-search\`} className="font-medium text-slate-800">\r
          {labels.search}\r
        </label>\r
        <span className="flex gap-2">\r
          <input\r
            id={\`\${id}-search\`}\r
            value={query}\r
            placeholder={searchPlaceholder}\r
            onChange={(event) => setQuery(event.target.value)}\r
            className={field}\r
          />\r
          <button type="submit" className="shrink-0 rounded-lg border border-slate-300 px-3">\r
            {labels.searchButton}\r
          </button>\r
        </span>\r
      </form>\r
      {results && !picked && !manual ? (\r
        results.length === 0 ? (\r
          <div className="grid justify-items-start gap-1">\r
            <p role="status" className="text-xs text-slate-500">\r
              {labels.noResults}\r
            </p>\r
            <button\r
              type="button"\r
              onClick={() => {\r
                setManual(true);\r
                window.setTimeout(() => roadRef.current?.focus());\r
              }}\r
              className="text-xs font-medium text-slate-700 underline underline-offset-2"\r
            >\r
              {labels.manualEntry}\r
            </button>\r
          </div>\r
        ) : (\r
          <ul\r
            aria-label={labels.search}\r
            className="grid divide-y divide-slate-100 rounded-lg border border-slate-200"\r
          >\r
            {results.map((result) => (\r
              <li key={result.zip + result.road}>\r
                <button\r
                  type="button"\r
                  onClick={() => {\r
                    setPicked(result);\r
                    window.setTimeout(() => detailRef.current?.focus());\r
                  }}\r
                  className="w-full px-3 py-2 text-left hover:bg-slate-50"\r
                >\r
                  <span className="mr-2 text-xs text-slate-500 tabular-nums">{result.zip}</span>\r
                  {result.road}\r
                </button>\r
              </li>\r
            ))}\r
          </ul>\r
        )\r
      ) : null}\r
      {address ? (\r
        <div className="grid gap-2">\r
          {picked ? (\r
            <p className="rounded-lg bg-slate-50 px-3 py-2">\r
              <span className="block text-xs text-slate-500">\r
                {labels.picked} · {picked.zip}\r
              </span>\r
              {picked.road}\r
            </p>\r
          ) : (\r
            <div className="grid grid-cols-[1fr_6rem] gap-2">\r
              <label className="grid gap-1 font-medium text-slate-800">\r
                {labels.road}\r
                <input\r
                  ref={roadRef}\r
                  value={manualAddress.road}\r
                  autoComplete="address-line1"\r
                  onChange={(event) =>\r
                    setManualAddress((current) => ({ ...current, road: event.target.value }))\r
                  }\r
                  className={field}\r
                />\r
              </label>\r
              <label className="grid gap-1 font-medium text-slate-800">\r
                {labels.zip}\r
                <input\r
                  value={manualAddress.zip}\r
                  inputMode="numeric"\r
                  autoComplete="postal-code"\r
                  onChange={(event) =>\r
                    setManualAddress((current) => ({ ...current, zip: event.target.value }))\r
                  }\r
                  className={field}\r
                />\r
              </label>\r
            </div>\r
          )}\r
          <label className="grid gap-1 font-medium text-slate-800">\r
            {labels.detail}\r
            <input\r
              ref={detailRef}\r
              value={detail}\r
              placeholder={detailPlaceholder}\r
              autoComplete="address-line2"\r
              onChange={(event) => setDetail(event.target.value)}\r
              className={field}\r
            />\r
          </label>\r
          <label className="flex items-center gap-2 text-slate-700">\r
            <input\r
              type="checkbox"\r
              checked={isDefault}\r
              onChange={(event) => setIsDefault(event.target.checked)}\r
            />\r
            {labels.makeDefault}\r
          </label>\r
          <button\r
            type="button"\r
            disabled={detail.trim() === "" || address.road.trim() === ""}\r
            onClick={() => onSave({ ...address, detail: detail.trim(), isDefault })}\r
            className="rounded-lg bg-slate-900 py-2 font-semibold text-white disabled:opacity-40"\r
          >\r
            {labels.save}\r
          </button>\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};