var e=`import { useCallback, useState } from "react";\r
\r
/**\r
 * Tracks screens in the chronological order the user visited them, like a browser history\r
 * stack. Call \`push\` when moving forward to a screen and \`back\` to pop back to the exact\r
 * screen the user just came from.\r
 */\r
export function useHistoryStack<T>(initialStack: readonly [T, ...T[]]) {\r
  const [stack, setStack] = useState<readonly [T, ...T[]]>(initialStack);\r
\r
  const push = useCallback((next: T) => {\r
    setStack((current) => {\r
      if (current[current.length - 1] === next) return current;\r
      return [...current, next];\r
    });\r
  }, []);\r
\r
  const back = useCallback(() => {\r
    setStack((current) => {\r
      if (current.length <= 1) return current;\r
      return current.slice(0, -1) as [T, ...T[]];\r
    });\r
  }, []);\r
\r
  const reset = useCallback(() => {\r
    setStack(initialStack);\r
  }, [initialStack]);\r
\r
  const current = stack[stack.length - 1] as T;\r
  const previous = stack.length > 1 ? stack[stack.length - 2] : undefined;\r
\r
  return {\r
    stack,\r
    current,\r
    previous,\r
    canGoBack: stack.length > 1,\r
    push,\r
    back,\r
    reset,\r
  };\r
}\r
\r
export interface HistoryBackButtonProps {\r
  /** Name of the previously visited screen (e.g. "검색", "무선 이어폰"). */\r
  readonly previousLabel?: string;\r
  readonly onBack: () => void;\r
  readonly disabled?: boolean;\r
}\r
\r
/**\r
 * Back button that returns along the user's chronological visit history.\r
 * Naming the previous screen makes the destination predictable when users arrive\r
 * from search, notifications, or cross-linked items.\r
 */\r
export function HistoryBackButton({\r
  previousLabel,\r
  onBack,\r
  disabled = false,\r
}: HistoryBackButtonProps) {\r
  const isDisabled = disabled || !previousLabel;\r
  const accessibleLabel = previousLabel\r
    ? \`\${previousLabel} 화면으로 뒤로 가기\`\r
    : "이전 방문 화면 없음";\r
\r
  return (\r
    <button\r
      type="button"\r
      disabled={isDisabled}\r
      aria-label={accessibleLabel}\r
      onClick={onBack}\r
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"\r
    >\r
      <span aria-hidden="true">←</span>\r
      <span>{previousLabel ?? "이전"}</span>\r
    </button>\r
  );\r
}\r
`;export{e as default};