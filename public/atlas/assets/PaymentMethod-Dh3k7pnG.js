var e=`import { useId } from "react";\r
\r
export interface PaymentOption {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly note?: string;\r
}\r
\r
export interface PaymentMethodProps {\r
  readonly options: readonly PaymentOption[];\r
  readonly value: string;\r
  readonly onChange: (id: string) => void;\r
  /** Shown under the card option when it is chosen, e.g. ["일시불", "3개월"]. */\r
  readonly installments?: readonly string[];\r
  readonly installment?: string;\r
  readonly onInstallmentChange?: (value: string) => void;\r
  readonly cardId?: string;\r
  readonly legend?: string;\r
  readonly installmentLabel?: string;\r
}\r
\r
/**\r
 * Payment method as large radio cards. Details that only one method needs, such as\r
 * card instalments, appear inside that card once it is chosen instead of up front.\r
 */\r
export function PaymentMethod({\r
  options,\r
  value,\r
  onChange,\r
  installments = [],\r
  installment,\r
  onInstallmentChange,\r
  cardId = "card",\r
  legend = "결제 수단",\r
  installmentLabel = "할부",\r
}: PaymentMethodProps) {\r
  const name = useId();\r
  return (\r
    <fieldset className="grid gap-2 text-sm">\r
      <legend className="mb-1 font-semibold text-slate-900">{legend}</legend>\r
      {options.map((option) => (\r
        <div\r
          key={option.id}\r
          className="rounded-xl border border-slate-200 has-checked:border-slate-900 has-checked:bg-slate-50"\r
        >\r
          <label className="flex cursor-pointer items-center gap-3 px-3 py-2.5">\r
            <input\r
              type="radio"\r
              name={name}\r
              checked={value === option.id}\r
              onChange={() => onChange(option.id)}\r
            />\r
            <span className="flex-1">\r
              <span className="block font-medium text-slate-900">{option.label}</span>\r
              {option.note ? <span className="text-xs text-slate-500">{option.note}</span> : null}\r
            </span>\r
          </label>\r
          {option.id === cardId && value === cardId && installments.length > 0 ? (\r
            <label className="flex items-center gap-2 border-t border-slate-200 px-3 py-2 text-xs text-slate-700">\r
              {installmentLabel}\r
              <select\r
                value={installment}\r
                onChange={(event) => onInstallmentChange?.(event.target.value)}\r
                className="rounded border border-slate-300 px-2 py-1"\r
              >\r
                {installments.map((item) => (\r
                  <option key={item}>{item}</option>\r
                ))}\r
              </select>\r
            </label>\r
          ) : null}\r
        </div>\r
      ))}\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};