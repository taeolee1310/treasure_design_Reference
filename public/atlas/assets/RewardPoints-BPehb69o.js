var e=`export interface RewardPointsProps {\r
  readonly price: number;\r
  /** Earn rate, e.g. 0.01 for 1%. */\r
  readonly rate: number;\r
  /** When the points arrive and other conditions. */\r
  readonly condition: string;\r
  readonly format?: (value: number) => string;\r
  readonly earnLabel?: (points: string, percent: number) => string;\r
}\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
\r
/**\r
 * Points to be earned, shown as an amount with the rate and the condition for getting\r
 * them (usually after the purchase is confirmed), so "적립" is not read as a discount.\r
 */\r
export function RewardPoints({\r
  price,\r
  rate,\r
  condition,\r
  format = won,\r
  earnLabel = (points, percent) => \`\${points} 적립 예정 (\${percent}%)\`,\r
}: RewardPointsProps) {\r
  const points = Math.floor(price * rate);\r
  return (\r
    <p className="grid text-sm">\r
      <span aria-live="polite" className="font-semibold text-emerald-700 tabular-nums">\r
        {earnLabel(format(points), Math.round(rate * 100))}\r
      </span>\r
      <span className="text-xs text-slate-500">{condition}</span>\r
    </p>\r
  );\r
}\r
`;export{e as default};