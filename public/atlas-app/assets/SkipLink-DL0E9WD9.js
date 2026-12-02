var e=`export interface SkipLinkProps {\r
  readonly href: string;\r
  readonly label?: string;\r
  /** Keep visible for embedded demos; in production leave false so it appears on focus. */\r
  readonly alwaysVisible?: boolean;\r
  readonly onSkip?: () => void;\r
}\r
\r
/**\r
 * First focusable link on a page that lets keyboard and screen-reader users jump past\r
 * repeated navigation straight to the main content landmark.\r
 */\r
export function SkipLink({\r
  href,\r
  label = "본문으로 건너뛰기",\r
  alwaysVisible = false,\r
  onSkip,\r
}: SkipLinkProps) {\r
  return (\r
    <a\r
      href={href}\r
      onClick={(event) => {\r
        if (!onSkip) return;\r
        event.preventDefault();\r
        onSkip();\r
      }}\r
      className={\`\${\r
        alwaysVisible ? "inline-block" : "sr-only focus:not-sr-only focus:inline-block"\r
      } rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none\`}\r
    >\r
      {label}\r
    </a>\r
  );\r
}\r
`;export{e as default};