var e=`export interface UnreadIndicatorProps {\r
  readonly unread: boolean;\r
  /** Read only by screen readers, e.g. "안 읽음". */\r
  readonly label?: string;\r
}\r
\r
/**\r
 * Blue dot that marks a new item in a list. Pair it with bold text for the item; the dot\r
 * is decorative and the state is given as hidden text after the title.\r
 */\r
export function UnreadIndicator({ unread, label = "안 읽음" }: UnreadIndicatorProps) {\r
  return (\r
    <>\r
      <span\r
        aria-hidden="true"\r
        className={\`size-2 shrink-0 rounded-full \${unread ? "bg-blue-600" : "bg-transparent"}\`}\r
      />\r
      {unread ? <span className="sr-only">{label}</span> : null}\r
    </>\r
  );\r
}\r
`;export{e as default};