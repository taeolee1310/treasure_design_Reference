var e=`export type PasskeyStatus = "idle" | "verifying" | "authenticated";\r
\r
export interface PasskeySignInProps {\r
  readonly accountHint: string;\r
  readonly status: PasskeyStatus;\r
  readonly onAuthenticate: () => void;\r
  readonly onFallback: () => void;\r
  readonly onReset?: () => void;\r
}\r
\r
/**\r
 * Passwordless passkey / biometric sign-in card with a clear verifying state and an\r
 * accessible fallback to password login when a device cannot use WebAuthn.\r
 */\r
export function PasskeySignIn({\r
  accountHint,\r
  status,\r
  onAuthenticate,\r
  onFallback,\r
  onReset,\r
}: PasskeySignInProps) {\r
  return (\r
    <section\r
      aria-label="패스키 로그인"\r
      className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-200 bg-white p-4"\r
    >\r
      <div className="space-y-0.5">\r
        <h3 className="text-sm font-semibold text-slate-900">패스키로 빠르게 로그인</h3>\r
        <p className="text-xs text-slate-500">{accountHint}</p>\r
      </div>\r
\r
      {status === "authenticated" ? (\r
        <div className="space-y-2 rounded-xl bg-emerald-50 p-3">\r
          <p role="status" className="text-xs font-medium text-emerald-800">\r
            패스키로 로그인됐어요\r
          </p>\r
          {onReset ? (\r
            <button\r
              type="button"\r
              onClick={onReset}\r
              className="rounded-md border border-emerald-200 bg-white px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              다시 시도\r
            </button>\r
          ) : null}\r
        </div>\r
      ) : (\r
        <div className="space-y-2">\r
          <button\r
            type="button"\r
            disabled={status === "verifying"}\r
            onClick={onAuthenticate}\r
            className="w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-wait disabled:bg-slate-500"\r
          >\r
            {status === "verifying" ? "기기 생체 인증 확인 중" : "패스키로 로그인"}\r
          </button>\r
          <button\r
            type="button"\r
            onClick={onFallback}\r
            className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            비밀번호로 대신 로그인\r
          </button>\r
        </div>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};