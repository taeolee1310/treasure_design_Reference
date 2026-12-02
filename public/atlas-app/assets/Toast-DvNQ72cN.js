var e=`import {\r
  createContext,\r
  use,\r
  useCallback,\r
  useEffect,\r
  useRef,\r
  useState,\r
  type ReactNode,\r
} from "react";\r
\r
const DEFAULT_DURATION_MS = 4000;\r
\r
const toneClasses = {\r
  neutral: "bg-slate-900 text-white",\r
  success: "bg-emerald-700 text-white",\r
  error: "bg-rose-700 text-white",\r
} as const;\r
\r
export type ToastTone = keyof typeof toneClasses;\r
\r
export interface ToastAction {\r
  readonly label: string;\r
  readonly onAction: () => void;\r
}\r
\r
export interface ToastOptions {\r
  readonly tone?: ToastTone;\r
  readonly action?: ToastAction;\r
  readonly durationMs?: number;\r
}\r
\r
interface ToastItem extends Required<Omit<ToastOptions, "action">> {\r
  readonly id: number;\r
  readonly message: string;\r
  readonly action?: ToastAction;\r
}\r
\r
type ShowToast = (message: string, options?: ToastOptions) => void;\r
\r
const ToastContext = createContext<ShowToast | null>(null);\r
\r
/** Returns \`showToast(message, options)\`. Must be used inside \`ToastProvider\`. */\r
export function useToast(): ShowToast {\r
  const showToast = use(ToastContext);\r
  if (!showToast) throw new Error("useToast must be used within a ToastProvider");\r
  return showToast;\r
}\r
\r
/**\r
 * Provides \`useToast\` and renders a polite live region at the bottom of the viewport.\r
 * The live region is always mounted so screen readers announce new messages.\r
 */\r
export function ToastProvider({ children }: { readonly children: ReactNode }) {\r
  const [toasts, setToasts] = useState<readonly ToastItem[]>([]);\r
  const nextIdRef = useRef(0);\r
\r
  const dismiss = useCallback((id: number) => {\r
    setToasts((current) => current.filter((toast) => toast.id !== id));\r
  }, []);\r
\r
  const showToast = useCallback<ShowToast>((message, options = {}) => {\r
    nextIdRef.current += 1;\r
    const toast: ToastItem = {\r
      id: nextIdRef.current,\r
      message,\r
      tone: options.tone ?? "neutral",\r
      durationMs: options.durationMs ?? DEFAULT_DURATION_MS,\r
      action: options.action,\r
    };\r
    // Keep the stack short so older messages do not pile up.\r
    setToasts((current) => [...current.slice(-2), toast]);\r
  }, []);\r
\r
  return (\r
    <ToastContext value={showToast}>\r
      {children}\r
      <div\r
        role="region"\r
        aria-label="Notifications"\r
        aria-live="polite"\r
        aria-relevant="additions"\r
        className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4"\r
      >\r
        {toasts.map((toast) => (\r
          <ToastMessage key={toast.id} toast={toast} onDismiss={dismiss} />\r
        ))}\r
      </div>\r
    </ToastContext>\r
  );\r
}\r
\r
function ToastMessage({\r
  toast,\r
  onDismiss,\r
}: {\r
  readonly toast: ToastItem;\r
  readonly onDismiss: (id: number) => void;\r
}) {\r
  const [paused, setPaused] = useState(false);\r
\r
  useEffect(() => {\r
    if (paused) return;\r
    const timer = window.setTimeout(() => onDismiss(toast.id), toast.durationMs);\r
    return () => window.clearTimeout(timer);\r
  }, [paused, toast.id, toast.durationMs, onDismiss]);\r
\r
  return (\r
    <div\r
      onPointerEnter={() => setPaused(true)}\r
      onPointerLeave={() => setPaused(false)}\r
      onFocus={() => setPaused(true)}\r
      onBlur={() => setPaused(false)}\r
      className={\`pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl px-4 py-3 text-sm shadow-lg \${toneClasses[toast.tone]}\`}\r
    >\r
      <p className="flex-1">{toast.message}</p>\r
      {toast.action ? (\r
        <button\r
          type="button"\r
          onClick={() => {\r
            toast.action?.onAction();\r
            onDismiss(toast.id);\r
          }}\r
          className="shrink-0 rounded-md px-2 py-1 font-semibold underline-offset-2 hover:underline"\r
        >\r
          {toast.action.label}\r
        </button>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};