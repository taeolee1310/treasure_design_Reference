var e=`export interface NearbyDevice {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly kind: "phone" | "tablet" | "laptop";\r
}\r
\r
export type NearbyStatus = "idle" | "waiting" | "sent" | "declined";\r
\r
export interface NearbyShareProps {\r
  readonly title: string;\r
  readonly devices: readonly NearbyDevice[];\r
  readonly searching: boolean;\r
  readonly target: string | null;\r
  readonly status: NearbyStatus;\r
  readonly onPick: (id: string) => void;\r
  readonly labels?: {\r
    readonly searching: string;\r
    readonly waiting: string;\r
    readonly sent: string;\r
    readonly declined: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  searching: "주변 기기를 찾는 중",\r
  waiting: "수락을 기다리는 중",\r
  sent: "보냈어요",\r
  declined: "상대가 거절했어요",\r
};\r
\r
function DeviceIcon({ kind }: { readonly kind: NearbyDevice["kind"] }) {\r
  const shape =\r
    kind === "phone"\r
      ? "M8 3h8v18H8z"\r
      : kind === "tablet"\r
        ? "M5 4h14v16H5z"\r
        : "M5 5h14v10H5zM3 18h18";\r
  return (\r
    <svg\r
      viewBox="0 0 24 24"\r
      aria-hidden="true"\r
      className="size-6 fill-none stroke-current stroke-2"\r
    >\r
      <path d={shape} strokeLinejoin="round" />\r
    </svg>\r
  );\r
}\r
\r
/**\r
 * Send to a nearby device: found devices appear as they are discovered, picking one\r
 * waits for the other side to accept, and the result (sent or declined) is announced.\r
 * Discovery itself comes from the platform; this is the surface around it.\r
 */\r
export function NearbyShare({\r
  title,\r
  devices,\r
  searching,\r
  target,\r
  status,\r
  onPick,\r
  labels = DEFAULT_LABELS,\r
}: NearbyShareProps) {\r
  const statusText = (id: string) =>\r
    id !== target\r
      ? ""\r
      : status === "waiting"\r
        ? labels.waiting\r
        : status === "sent"\r
          ? labels.sent\r
          : status === "declined"\r
            ? labels.declined\r
            : "";\r
  return (\r
    <section aria-label={title} className="grid gap-3">\r
      <p aria-live="polite" className="flex items-center gap-2 text-xs text-slate-600">\r
        {searching ? (\r
          <span\r
            aria-hidden="true"\r
            className="size-2 animate-ping rounded-full bg-blue-500 motion-reduce:animate-none"\r
          />\r
        ) : null}\r
        {searching ? labels.searching : ""}\r
      </p>\r
      <ul className="grid grid-cols-3 gap-2">\r
        {devices.map((device) => (\r
          <li\r
            key={device.id}\r
            className="transition duration-300 motion-reduce:transition-none starting:scale-90 starting:opacity-0"\r
          >\r
            <button\r
              type="button"\r
              disabled={status === "waiting"}\r
              onClick={() => onPick(device.id)}\r
              aria-describedby={device.id === target ? \`\${device.id}-status\` : undefined}\r
              className={\`grid w-full justify-items-center gap-1 rounded-xl p-2 text-xs text-slate-800 hover:bg-slate-100 disabled:cursor-wait \${device.id === target && status === "sent" ? "bg-emerald-50" : ""}\`}\r
            >\r
              <span\r
                className={\`grid size-11 place-items-center rounded-full \${device.id === target && status === "waiting" ? "bg-blue-100 text-blue-700 ring-2 ring-blue-400" : "bg-slate-100 text-slate-600"}\`}\r
              >\r
                <DeviceIcon kind={device.kind} />\r
              </span>\r
              {device.name}\r
              <span\r
                id={\`\${device.id}-status\`}\r
                role={device.id === target ? "status" : undefined}\r
                className="h-4 text-[11px] text-slate-500"\r
              >\r
                {statusText(device.id)}\r
              </span>\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};