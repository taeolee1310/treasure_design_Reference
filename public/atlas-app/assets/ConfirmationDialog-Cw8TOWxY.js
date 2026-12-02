var e=`import {\r
  createContext,\r
  use,\r
  useCallback,\r
  useEffect,\r
  useId,\r
  useRef,\r
  useState,\r
  type ReactNode,\r
} from "react";\r
\r
export interface ConfirmOptions {\r
  readonly title: string;\r
  readonly description?: string;\r
  /** Verb for the action, e.g. "나가기". Avoid a bare "확인". */\r
  readonly confirmLabel: string;\r
  readonly cancelLabel?: string;\r
  /** \`danger\` styles the confirm button for destructive actions. */\r
  readonly tone?: "default" | "danger";\r
}\r
\r
/** Asks the user and resolves \`true\` when they confirm, \`false\` when they cancel or dismiss. */\r
type Confirm = (options: ConfirmOptions) => Promise<boolean>;\r
\r
const ConfirmContext = createContext<Confirm | null>(null);\r
\r
/** Returns \`confirm(options)\`. Must be used inside \`ConfirmationDialogProvider\`. */\r
export function useConfirm(): Confirm {\r
  const confirm = use(ConfirmContext);\r
  if (!confirm) throw new Error("useConfirm must be used within a ConfirmationDialogProvider");\r
  return confirm;\r
}\r
\r
interface PendingRequest {\r
  readonly options: ConfirmOptions;\r
  readonly resolve: (confirmed: boolean) => void;\r
}\r
\r
const toneClasses = {\r
  default: "bg-slate-900 hover:bg-slate-700",\r
  danger: "bg-rose-600 hover:bg-rose-700",\r
} as const;\r
\r
/**\r
 * Promise-based confirmation: \`if (await confirm({ ... })) leave();\`.\r
 *\r
 * One native modal dialog serves the whole app. The cancel button comes first and gets\r
 * focus, so pressing Enter by habit never runs the action; Escape and a backdrop click\r
 * resolve \`false\`.\r
 */\r
export function ConfirmationDialogProvider({ children }: { readonly children: ReactNode }) {\r
  const [request, setRequest] = useState<PendingRequest | null>(null);\r
  // Mirrors \`request\` so a newer call or unmount can settle the one still waiting.\r
  const pendingRef = useRef<PendingRequest | null>(null);\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
  const cancelRef = useRef<HTMLButtonElement>(null);\r
  const titleId = useId();\r
  const descriptionId = useId();\r
\r
  const confirm = useCallback<Confirm>(\r
    (options) =>\r
      new Promise<boolean>((resolve) => {\r
        // Only one question at a time: an unanswered earlier one counts as cancelled.\r
        pendingRef.current?.resolve(false);\r
        const next = { options, resolve };\r
        pendingRef.current = next;\r
        setRequest(next);\r
      }),\r
    [],\r
  );\r
\r
  useEffect(() => () => pendingRef.current?.resolve(false), []);\r
\r
  useEffect(() => {\r
    const dialog = dialogRef.current;\r
    if (!dialog) return;\r
    if (request && !dialog.open) {\r
      dialog.showModal();\r
      cancelRef.current?.focus();\r
    }\r
    if (!request && dialog.open) dialog.close();\r
  }, [request]);\r
\r
  function settle(confirmed: boolean) {\r
    pendingRef.current?.resolve(confirmed);\r
    pendingRef.current = null;\r
    setRequest(null);\r
  }\r
\r
  const options = request?.options;\r
\r
  return (\r
    <ConfirmContext value={confirm}>\r
      {children}\r
      <dialog\r
        ref={dialogRef}\r
        aria-labelledby={titleId}\r
        aria-describedby={options?.description ? descriptionId : undefined}\r
        onCancel={(event) => {\r
          event.preventDefault();\r
          settle(false);\r
        }}\r
        onClick={(event) => {\r
          if (event.target === event.currentTarget) settle(false);\r
        }}\r
        className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-2xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/50"\r
      >\r
        {options ? (\r
          <div className="p-6">\r
            <h2 id={titleId} className="text-lg font-semibold">\r
              {options.title}\r
            </h2>\r
            {options.description ? (\r
              <p id={descriptionId} className="mt-2 text-sm leading-6 text-slate-600">\r
                {options.description}\r
              </p>\r
            ) : null}\r
            <div className="mt-6 flex justify-end gap-2">\r
              <button\r
                ref={cancelRef}\r
                type="button"\r
                onClick={() => settle(false)}\r
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
              >\r
                {options.cancelLabel ?? "취소"}\r
              </button>\r
              <button\r
                type="button"\r
                onClick={() => settle(true)}\r
                className={\`rounded-lg px-4 py-2 text-sm font-semibold text-white \${toneClasses[options.tone ?? "default"]}\`}\r
              >\r
                {options.confirmLabel}\r
              </button>\r
            </div>\r
          </div>\r
        ) : null}\r
      </dialog>\r
    </ConfirmContext>\r
  );\r
}\r
`;export{e as default};