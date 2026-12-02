var e=`export interface CouponClaimProps {\r
  /** e.g. "5,000원 할인". */\r
  readonly title: string;\r
  /** Conditions people must meet: minimum order, period, products. */\r
  readonly conditions: readonly string[];\r
  readonly claimed: boolean;\r
  readonly onClaim: () => void;\r
  readonly claimLabel?: string;\r
  readonly claimedLabel?: string;\r
}\r
\r
/**\r
 * Coupon with its conditions spelled out before it is claimed, and a button that turns\r
 * into a done state once claimed. The conditions are part of the coupon, not a footnote.\r
 */\r
export function CouponClaim({\r
  title,\r
  conditions,\r
  claimed,\r
  onClaim,\r
  claimLabel = "쿠폰 받기",\r
  claimedLabel = "받았어요",\r
}: CouponClaimProps) {\r
  return (\r
    <section\r
      aria-label={title}\r
      className="flex overflow-hidden rounded-xl border border-dashed border-rose-300 bg-rose-50"\r
    >\r
      <div className="flex-1 p-3">\r
        <p className="text-lg font-bold text-rose-700">{title}</p>\r
        <ul className="mt-1 grid gap-0.5 text-xs text-slate-700">\r
          {conditions.map((condition) => (\r
            <li key={condition}>{condition}</li>\r
          ))}\r
        </ul>\r
      </div>\r
      <button\r
        type="button"\r
        disabled={claimed}\r
        onClick={onClaim}\r
        className="w-24 border-l border-dashed border-rose-300 bg-rose-600 text-sm font-semibold text-white disabled:bg-white disabled:text-rose-700"\r
      >\r
        {claimed ? claimedLabel : claimLabel}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};