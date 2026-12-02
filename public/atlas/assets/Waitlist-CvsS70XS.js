var e=`import { useId, useState } from "react";\r
\r
export interface WaitlistSession {\r
  readonly id: string;\r
  readonly label: string;\r
  /** Seats still on sale; 0 means sold out and open to the waitlist. */\r
  readonly seatsLeft: number;\r
  /** People already waiting. */\r
  readonly waiting: number;\r
}\r
\r
export interface WaitlistLabels {\r
  readonly session: string;\r
  readonly soldOut: (waiting: number) => string;\r
  /** Points to a session that still has seats, e.g. (session, seats) => \`\${session}은 \${seats}석 남았어요\`. */\r
  readonly openInstead: (session: string, seats: number) => string;\r
  readonly book: string;\r
  readonly seats: string;\r
  readonly fewer: string;\r
  readonly more: string;\r
  readonly join: string;\r
  readonly joined: (position: number, session: string, seats: number) => string;\r
  readonly terms: string;\r
  readonly leave: string;\r
  readonly left: string;\r
}\r
\r
export interface WaitlistProps {\r
  readonly sessions: readonly WaitlistSession[];\r
  readonly maxSeats: number;\r
  readonly labels: WaitlistLabels;\r
  readonly onBook?: (sessionId: string) => void;\r
}\r
\r
/**\r
 * Waitlist for a sold-out session. A session that still has seats is offered first; joining\r
 * shows the place in the queue and the rule for when a seat frees up (how long there is to\r
 * pay), and leaving takes one press. Seat count is part of the request because two seats\r
 * free up less often than one.\r
 */\r
export function Waitlist({ sessions, maxSeats, labels, onBook }: WaitlistProps) {\r
  const id = useId();\r
  const soldOut = sessions.filter((session) => session.seatsLeft === 0);\r
  const open = sessions.find((session) => session.seatsLeft > 0);\r
  const [sessionId, setSessionId] = useState(soldOut[0]?.id ?? "");\r
  const [seats, setSeats] = useState(1);\r
  const [entry, setEntry] = useState<{ sessionId: string; position: number; seats: number } | null>(\r
    null,\r
  );\r
  const [message, setMessage] = useState("");\r
  const session = sessions.find((candidate) => candidate.id === sessionId);\r
  const joinedSession = entry && sessions.find((candidate) => candidate.id === entry.sessionId);\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      {open ? (\r
        <p className="flex items-center justify-between gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs text-emerald-900">\r
          {labels.openInstead(open.label, open.seatsLeft)}\r
          <button\r
            type="button"\r
            onClick={() => onBook?.(open.id)}\r
            className="shrink-0 rounded-md bg-emerald-700 px-2 py-1 font-semibold text-white hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            {labels.book}\r
          </button>\r
        </p>\r
      ) : null}\r
\r
      {entry && joinedSession ? (\r
        <div className="space-y-2 rounded-lg border border-slate-200 p-3">\r
          <p role="status" className="font-semibold text-slate-900">\r
            {labels.joined(entry.position, joinedSession.label, entry.seats)}\r
          </p>\r
          <p className="text-xs text-slate-600">{labels.terms}</p>\r
          <button\r
            type="button"\r
            onClick={() => {\r
              setEntry(null);\r
              setMessage(labels.left);\r
            }}\r
            className="rounded-md border border-slate-300 px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            {labels.leave}\r
          </button>\r
        </div>\r
      ) : (\r
        <>\r
          <fieldset>\r
            <legend className="mb-1 text-xs text-slate-500">{labels.session}</legend>\r
            <div className="space-y-1">\r
              {soldOut.map((option) => (\r
                <label\r
                  key={option.id}\r
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-300 px-3 py-1 has-checked:border-slate-900 has-checked:ring-1 has-checked:ring-slate-900 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
                >\r
                  <input\r
                    type="radio"\r
                    name={\`\${id}-session\`}\r
                    checked={option.id === sessionId}\r
                    onChange={() => setSessionId(option.id)}\r
                    className="sr-only"\r
                  />\r
                  <span className="text-slate-900">{option.label}</span>\r
                  <span className="text-xs text-slate-500">{labels.soldOut(option.waiting)}</span>\r
                </label>\r
              ))}\r
            </div>\r
          </fieldset>\r
          <div className="flex items-center justify-between">\r
            <span id={\`\${id}-seats\`} className="text-xs text-slate-500">\r
              {labels.seats}\r
            </span>\r
            <div role="group" aria-labelledby={\`\${id}-seats\`} className="flex items-center gap-2">\r
              <button\r
                type="button"\r
                aria-label={labels.fewer}\r
                disabled={seats <= 1}\r
                onClick={() => setSeats(seats - 1)}\r
                className="grid size-7 place-items-center rounded-md border border-slate-300 disabled:text-slate-300 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              >\r
                −\r
              </button>\r
              <span className="w-4 text-center tabular-nums">{seats}</span>\r
              <button\r
                type="button"\r
                aria-label={labels.more}\r
                disabled={seats >= maxSeats}\r
                onClick={() => setSeats(seats + 1)}\r
                className="grid size-7 place-items-center rounded-md border border-slate-300 disabled:text-slate-300 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              >\r
                +\r
              </button>\r
            </div>\r
          </div>\r
          <button\r
            type="button"\r
            disabled={!session}\r
            onClick={() => {\r
              if (!session) return;\r
              setEntry({ sessionId: session.id, position: session.waiting + 1, seats });\r
              setMessage("");\r
            }}\r
            className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"\r
          >\r
            {labels.join}\r
          </button>\r
        </>\r
      )}\r
      {entry ? null : (\r
        <p role="status" className="min-h-4 text-xs text-slate-600">\r
          {message}\r
        </p>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};