var e=`import { useId, useState } from "react";\r
\r
export interface BookingService {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly minutes: number;\r
}\r
\r
export interface BookingStaff {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly serviceIds: readonly string[];\r
  /** Booked blocks as [start, end) in minutes from midnight, e.g. [[900, 960]] for 15:00–16:00. */\r
  readonly busy: readonly (readonly [number, number])[];\r
}\r
\r
export interface ServiceBookingLabels {\r
  readonly service: string;\r
  /** Text of a service option, e.g. (service) => \`\${service.label} \${service.minutes}분\`. */\r
  readonly serviceOption: (service: BookingService) => string;\r
  readonly staff: string;\r
  readonly time: string;\r
  readonly next: string;\r
  readonly book: string;\r
  readonly chooseTime: string;\r
  /** Notice when a service change frees the time, e.g. (time, minutes) => \`\${time}부터 \${minutes}분이…\`. */\r
  readonly timeCleared: (time: string, minutes: number, nextTime: string | null) => string;\r
  /** Notice when a service change frees the staff member. */\r
  readonly staffCleared: (name: string, service: string) => string;\r
}\r
\r
export interface ServiceBookingProps {\r
  readonly services: readonly BookingService[];\r
  readonly staff: readonly BookingStaff[];\r
  /** Start times offered, e.g. ["13:00", "13:30"]. */\r
  readonly slots: readonly string[];\r
  /** Closing time in minutes from midnight. */\r
  readonly closesAt: number;\r
  readonly initial: { readonly serviceId: string; readonly staffId: string; readonly time: string };\r
  readonly labels: ServiceBookingLabels;\r
}\r
\r
const toMinutes = (time: string) => {\r
  const [hours = 0, minutes = 0] = time.split(":").map(Number);\r
  return hours * 60 + minutes;\r
};\r
\r
/**\r
 * Booking form where service, staff member and start time depend on one another. Changing the\r
 * service keeps every choice that still works: the staff member stays if they offer it, the\r
 * time stays if the longer block is still free. Anything that no longer fits is released\r
 * with a notice, and the next start time that does fit is pointed out.\r
 */\r
export function ServiceBooking({\r
  services,\r
  staff,\r
  slots,\r
  closesAt,\r
  initial,\r
  labels,\r
}: ServiceBookingProps) {\r
  const id = useId();\r
  const [serviceId, setServiceId] = useState(initial.serviceId);\r
  const [staffId, setStaffId] = useState<string | null>(initial.staffId);\r
  const [time, setTime] = useState<string | null>(initial.time);\r
  const [notice, setNotice] = useState("");\r
  const [suggested, setSuggested] = useState<string | null>(null);\r
  const service = services.find((candidate) => candidate.id === serviceId)!;\r
  const member = staff.find((candidate) => candidate.id === staffId);\r
\r
  function fits(person: BookingStaff | undefined, minutes: number, start: string) {\r
    if (!person) return false;\r
    const from = toMinutes(start);\r
    const to = from + minutes;\r
    return (\r
      to <= closesAt && person.busy.every(([busyFrom, busyTo]) => to <= busyFrom || from >= busyTo)\r
    );\r
  }\r
\r
  function chooseService(next: BookingService) {\r
    setServiceId(next.id);\r
    setSuggested(null);\r
    if (member && !member.serviceIds.includes(next.id)) {\r
      setStaffId(null);\r
      setTime(null);\r
      setNotice(labels.staffCleared(member.name, next.label));\r
      return;\r
    }\r
    if (time && !fits(member, next.minutes, time)) {\r
      const after = slots.find(\r
        (slot) => toMinutes(slot) > toMinutes(time) && fits(member, next.minutes, slot),\r
      );\r
      setTime(null);\r
      setSuggested(after ?? null);\r
      setNotice(labels.timeCleared(time, next.minutes, after ?? null));\r
      return;\r
    }\r
    setNotice("");\r
  }\r
\r
  const chip =\r
    "rounded-full border px-2.5 py-0.5 text-sm has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600 has-disabled:cursor-not-allowed has-disabled:border-slate-100 has-disabled:text-slate-300";\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      <fieldset>\r
        <legend className="float-left w-14 pt-1 text-xs text-slate-500">{labels.service}</legend>\r
        <div className="flex flex-wrap gap-1.5">\r
          {services.map((option) => (\r
            <label key={option.id} className={\`cursor-pointer border-slate-300 \${chip}\`}>\r
              <input\r
                type="radio"\r
                name={\`\${id}-service\`}\r
                checked={option.id === serviceId}\r
                onChange={() => chooseService(option)}\r
                className="sr-only"\r
              />\r
              {labels.serviceOption(option)}\r
            </label>\r
          ))}\r
        </div>\r
      </fieldset>\r
\r
      <fieldset>\r
        <legend className="float-left w-14 pt-1 text-xs text-slate-500">{labels.staff}</legend>\r
        <div className="flex flex-wrap gap-1.5">\r
          {staff.map((person) => (\r
            <label key={person.id} className={\`cursor-pointer border-slate-300 \${chip}\`}>\r
              <input\r
                type="radio"\r
                name={\`\${id}-staff\`}\r
                checked={person.id === staffId}\r
                disabled={!person.serviceIds.includes(serviceId)}\r
                onChange={() => {\r
                  setStaffId(person.id);\r
                  setTime(null);\r
                  setSuggested(null);\r
                  setNotice("");\r
                }}\r
                className="sr-only"\r
              />\r
              {person.name}\r
            </label>\r
          ))}\r
        </div>\r
      </fieldset>\r
\r
      <fieldset>\r
        <legend className="float-left w-14 pt-1 text-xs text-slate-500">{labels.time}</legend>\r
        <div className="grid grid-cols-4 gap-1.5">\r
          {slots.map((slot) => (\r
            <label\r
              key={slot}\r
              className={\`relative cursor-pointer rounded-md border py-1 text-center tabular-nums \${slot === suggested ? "border-blue-500" : "border-slate-300"} has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600 has-disabled:cursor-not-allowed has-disabled:border-slate-100 has-disabled:text-slate-300\`}\r
            >\r
              <input\r
                type="radio"\r
                name={\`\${id}-time\`}\r
                checked={slot === time}\r
                disabled={!fits(member, service.minutes, slot)}\r
                onChange={() => {\r
                  setTime(slot);\r
                  setSuggested(null);\r
                  setNotice("");\r
                }}\r
                className="sr-only"\r
              />\r
              {slot}\r
              {slot === suggested && (\r
                <span className="absolute top-0 left-1/2 -translate-1/2 rounded-sm bg-blue-600 px-1 text-[9px] leading-3 whitespace-nowrap text-white">\r
                  {labels.next}\r
                </span>\r
              )}\r
            </label>\r
          ))}\r
        </div>\r
      </fieldset>\r
\r
      <p role="status" className="min-h-8 text-xs leading-4 text-amber-700">\r
        {notice}\r
      </p>\r
\r
      <button\r
        type="button"\r
        disabled={!member || !time}\r
        className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"\r
      >\r
        {member && time\r
          ? \`\${labels.book} · \${service.label} · \${member.name} · \${time}\`\r
          : labels.chooseTime}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};