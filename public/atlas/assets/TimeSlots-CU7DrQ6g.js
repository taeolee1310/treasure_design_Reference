var e=`import { useId } from "react";\r
\r
export interface TimeSlot {\r
  readonly time: string;\r
  readonly available: boolean;\r
}\r
\r
export interface TimeSlotsProps {\r
  readonly label: string;\r
  readonly slots: readonly TimeSlot[];\r
  readonly value: string | null;\r
  readonly onChange: (time: string) => void;\r
  /** Shown on slots that are taken. */\r
  readonly fullLabel?: string;\r
}\r
\r
/**\r
 * Grid of bookable times. Each slot is a native radio styled as a button, so arrow keys\r
 * move between free slots and taken slots are disabled and say why ("마감") in text.\r
 */\r
export function TimeSlots({ label, slots, value, onChange, fullLabel = "마감" }: TimeSlotsProps) {\r
  const name = useId();\r
  return (\r
    <fieldset>\r
      <legend className="text-sm font-medium text-slate-800">{label}</legend>\r
      <div className="mt-2 grid grid-cols-3 gap-2">\r
        {slots.map((slot) => (\r
          <label key={slot.time} className="relative">\r
            <input\r
              type="radio"\r
              name={name}\r
              value={slot.time}\r
              disabled={!slot.available}\r
              checked={value === slot.time}\r
              onChange={() => onChange(slot.time)}\r
              className="peer sr-only"\r
            />\r
            <span className="flex h-11 cursor-pointer flex-col items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800 tabular-nums peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600/40 peer-disabled:cursor-not-allowed peer-disabled:border-slate-200 peer-disabled:bg-slate-50 peer-disabled:text-slate-400">\r
              {slot.time}\r
              {slot.available ? null : <span className="text-[11px] font-normal">{fullLabel}</span>}\r
            </span>\r
          </label>\r
        ))}\r
      </div>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};