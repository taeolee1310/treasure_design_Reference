var e=`export interface FeatureDotProps {\r
  readonly show: boolean;\r
  /** Read by screen readers next to the menu item, e.g. "새 기능". */\r
  readonly label?: string;\r
}\r
\r
/**\r
 * Small dot on a menu item that just appeared. Hide it once the item has been opened and\r
 * remember that (e.g. in localStorage), so it stays meaningful. The state is given as\r
 * hidden text.\r
 */\r
export function FeatureDot({ show, label = "새 기능" }: FeatureDotProps) {\r
  if (!show) return null;\r
  return (\r
    <>\r
      <span aria-hidden="true" className="size-1.5 rounded-full bg-rose-500" />\r
      <span className="sr-only">, {label}</span>\r
    </>\r
  );\r
}\r
`;export{e as default};