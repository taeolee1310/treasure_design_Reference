var e=`const DEFAULT_LABELS = {\r
  reference: "기준 가격",\r
  current: "적용 가격",\r
  regular: "판매가",\r
  condition: "조건",\r
};\r
\r
interface StrikethroughPriceProps {\r
  readonly referencePrice?: string;\r
  readonly price: string;\r
  readonly condition?: string;\r
  readonly labels?: typeof DEFAULT_LABELS;\r
}\r
\r
export function StrikethroughPrice({\r
  referencePrice,\r
  price,\r
  condition,\r
  labels = DEFAULT_LABELS,\r
}: StrikethroughPriceProps) {\r
  return (\r
    <dl className="grid gap-1.5 text-sm text-slate-700">\r
      {referencePrice ? (\r
        <div className="flex gap-2">\r
          <dt>{labels.reference}</dt>\r
          <dd>\r
            <s>{referencePrice}</s>\r
          </dd>\r
        </div>\r
      ) : null}\r
      <div className="flex gap-2">\r
        <dt>{referencePrice ? labels.current : labels.regular}</dt>\r
        <dd className="font-semibold text-slate-900">{price}</dd>\r
      </div>\r
      {condition ? (\r
        <div className="flex gap-2 text-xs">\r
          <dt>{labels.condition}</dt>\r
          <dd>{condition}</dd>\r
        </div>\r
      ) : null}\r
    </dl>\r
  );\r
}\r
`;export{e as default};