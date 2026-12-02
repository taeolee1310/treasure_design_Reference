var e=`export interface BadgeProps {\r
  readonly count: number;\r
  /** Larger counts show as "99+". */\r
  readonly max?: number;\r
  readonly className?: string;\r
}\r
\r
/**\r
 * Small count bubble on top of an icon (new items, cart size). It is decorative:\r
 * put the number in the control's accessible name too ("장바구니, 상품 3개"),\r
 * because a bubble alone is not read. Nothing is shown for zero.\r
 */\r
export function Badge({ count, max = 99, className = "" }: BadgeProps) {\r
  if (count <= 0) return null;\r
  return (\r
    <span\r
      aria-hidden="true"\r
      className={\`grid h-5 min-w-5 place-items-center rounded-full bg-rose-600 px-1.5 text-[11px] leading-none font-semibold text-white tabular-nums ring-2 ring-white \${className}\`}\r
    >\r
      {count > max ? \`\${max}+\` : count}\r
    </span>\r
  );\r
}\r
`;export{e as default};