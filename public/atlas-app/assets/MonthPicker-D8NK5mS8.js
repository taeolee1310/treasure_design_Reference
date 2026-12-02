var e=`export interface YearMonth {\r
  readonly year: number;\r
  /** 1–12 */\r
  readonly month: number;\r
}\r
\r
export interface MonthPickerProps {\r
  readonly label: string;\r
  readonly value: YearMonth;\r
  readonly onChange: (value: YearMonth) => void;\r
  /** Latest month that can be picked, e.g. this month. */\r
  readonly max?: YearMonth;\r
  readonly monthLabel?: (month: number) => string;\r
  readonly yearLabel?: (year: number) => string;\r
}\r
\r
const toIndex = (value: YearMonth) => value.year * 12 + value.month - 1;\r
\r
/**\r
 * Year and month without a day: a year switcher and twelve month buttons. Months after\r
 * \`max\` are disabled. Good for statements, card expiry and monthly reports.\r
 */\r
export function MonthPicker({\r
  label,\r
  value,\r
  onChange,\r
  max,\r
  monthLabel = (month) => \`\${month}월\`,\r
  yearLabel = (year) => \`\${year}년\`,\r
}: MonthPickerProps) {\r
  const canGoNext = !max || value.year < max.year;\r
  return (\r
    <div className="w-64 rounded-xl border border-slate-200 bg-white p-3">\r
      <p className="text-sm font-medium text-slate-800">{label}</p>\r
      <div className="mt-2 flex items-center justify-between">\r
        <button\r
          type="button"\r
          aria-label={\`이전 해, \${yearLabel(value.year - 1)}\`}\r
          onClick={() => onChange({ ...value, year: value.year - 1 })}\r
          className="grid size-8 place-items-center rounded-md hover:bg-slate-100"\r
        >\r
          <span aria-hidden="true">‹</span>\r
        </button>\r
        <span aria-live="polite" className="text-sm font-semibold text-slate-900">\r
          {yearLabel(value.year)}\r
        </span>\r
        <button\r
          type="button"\r
          aria-label={\`다음 해, \${yearLabel(value.year + 1)}\`}\r
          disabled={!canGoNext}\r
          onClick={() =>\r
            onChange({\r
              year: value.year + 1,\r
              month:\r
                max && value.year + 1 === max.year ? Math.min(value.month, max.month) : value.month,\r
            })\r
          }\r
          className="grid size-8 place-items-center rounded-md hover:bg-slate-100 disabled:text-slate-300 disabled:hover:bg-transparent"\r
        >\r
          <span aria-hidden="true">›</span>\r
        </button>\r
      </div>\r
      <div className="mt-2 grid grid-cols-4 gap-1.5">\r
        {Array.from({ length: 12 }, (_, index) => index + 1).map((month) => {\r
          const option = { year: value.year, month };\r
          const disabled = max ? toIndex(option) > toIndex(max) : false;\r
          return (\r
            <button\r
              key={month}\r
              type="button"\r
              disabled={disabled}\r
              aria-pressed={value.month === month}\r
              aria-label={\`\${yearLabel(value.year)} \${monthLabel(month)}\`}\r
              onClick={() => onChange(option)}\r
              className="h-9 rounded-lg text-sm text-slate-800 hover:bg-slate-100 disabled:text-slate-300 disabled:hover:bg-transparent aria-pressed:bg-blue-600 aria-pressed:font-semibold aria-pressed:text-white"\r
            >\r
              {monthLabel(month)}\r
            </button>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};