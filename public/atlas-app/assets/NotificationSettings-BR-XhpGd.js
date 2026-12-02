var e=`export interface NotificationTopic {\r
  readonly id: string;\r
  readonly label: string;\r
  /** Channels that cannot be turned off, e.g. order updates by push. */\r
  readonly required?: readonly string[];\r
}\r
\r
export interface NotificationChannel {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
export interface NotificationSettingsProps {\r
  readonly topics: readonly NotificationTopic[];\r
  readonly channels: readonly NotificationChannel[];\r
  /** Enabled pairs as "topic:channel". */\r
  readonly enabled: ReadonlySet<string>;\r
  readonly onChange: (enabled: ReadonlySet<string>) => void;\r
  readonly caption: string;\r
  readonly requiredNote?: string;\r
  readonly checkboxLabel?: (topic: string, channel: string) => string;\r
}\r
\r
/**\r
 * What to be told about, by which channel: a small grid of checkboxes with topics as\r
 * rows and channels as columns. Notices that must reach the user are checked and\r
 * locked, and say why.\r
 */\r
export function NotificationSettings({\r
  topics,\r
  channels,\r
  enabled,\r
  onChange,\r
  caption,\r
  requiredNote = "필수 알림은 끌 수 없어요",\r
  checkboxLabel = (topic, channel) => \`\${topic} \${channel}\`,\r
}: NotificationSettingsProps) {\r
  function toggle(key: string, on: boolean) {\r
    const next = new Set(enabled);\r
    if (on) next.add(key);\r
    else next.delete(key);\r
    onChange(next);\r
  }\r
  return (\r
    <div className="grid gap-2 text-sm">\r
      <table className="w-full text-left">\r
        <caption className="mb-2 text-left font-semibold text-slate-900">{caption}</caption>\r
        <thead>\r
          <tr className="text-xs text-slate-500">\r
            <th scope="col" className="font-normal" />\r
            {channels.map((channel) => (\r
              <th key={channel.id} scope="col" className="px-1 text-center font-normal">\r
                {channel.label}\r
              </th>\r
            ))}\r
          </tr>\r
        </thead>\r
        <tbody>\r
          {topics.map((topic) => (\r
            <tr key={topic.id} className="border-t border-slate-100">\r
              <th scope="row" className="py-2 font-normal text-slate-800">\r
                {topic.label}\r
              </th>\r
              {channels.map((channel) => {\r
                const key = \`\${topic.id}:\${channel.id}\`;\r
                const required = topic.required?.includes(channel.id) ?? false;\r
                return (\r
                  <td key={channel.id} className="text-center">\r
                    <input\r
                      type="checkbox"\r
                      aria-label={checkboxLabel(topic.label, channel.label)}\r
                      checked={required || enabled.has(key)}\r
                      disabled={required}\r
                      onChange={(event) => toggle(key, event.target.checked)}\r
                    />\r
                  </td>\r
                );\r
              })}\r
            </tr>\r
          ))}\r
        </tbody>\r
      </table>\r
      <p className="text-xs text-slate-500">{requiredNote}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};