var e=`import type { ReactNode } from "react";\r
\r
export interface ZPatternProps {\r
  /** Top left: who this is (logo). */\r
  readonly brand: ReactNode;\r
  /** Top right: a secondary action (로그인). */\r
  readonly topAction: ReactNode;\r
  /** Middle: the message the eye crosses on the diagonal. */\r
  readonly message: ReactNode;\r
  /** Bottom left: supporting visual or proof. */\r
  readonly visual: ReactNode;\r
  /** Bottom right: the main action, where the Z ends. */\r
  readonly mainAction: ReactNode;\r
}\r
\r
/**\r
 * Simple page laid out along the Z the eye follows on sparse screens: brand top left, a\r
 * secondary action top right, the message across the middle, and the main action bottom\r
 * right where the scan ends. DOM order follows the same path, so reading order matches.\r
 */\r
export function ZPattern({ brand, topAction, message, visual, mainAction }: ZPatternProps) {\r
  return (\r
    <div className="grid h-full grid-cols-2 grid-rows-[auto_1fr_auto] gap-3 p-4">\r
      <div className="self-start">{brand}</div>\r
      <div className="justify-self-end">{topAction}</div>\r
      <div className="col-span-2 self-center">{message}</div>\r
      <div className="self-end">{visual}</div>\r
      <div className="self-end justify-self-end">{mainAction}</div>\r
    </div>\r
  );\r
}\r
`;export{e as default};