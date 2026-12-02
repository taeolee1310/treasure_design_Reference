var e=`import { useId, useRef, useState, type ReactNode } from "react";\r
\r
export interface Rule<T> {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly test: (item: T) => boolean;\r
}\r
\r
export type MatchMode = "all" | "any";\r
\r
export interface RuleBuilderProps<T> {\r
  readonly items: readonly T[];\r
  readonly rules: readonly Rule<T>[];\r
  readonly initialRuleIds?: readonly string[];\r
  readonly initialMode?: MatchMode;\r
  /** Legend of the match switch, e.g. "조건 충족 방식". */\r
  readonly modeLabel: string;\r
  /** Labels of the two match modes, e.g. { all: "모두 충족", any: "하나 이상 충족" }. */\r
  readonly modeLabels: Readonly<Record<MatchMode, string>>;\r
  /** Word shown between added rules for each mode, e.g. { all: "그리고", any: "또는" }. */\r
  readonly joinLabels: Readonly<Record<MatchMode, string>>;\r
  /** Text of the button that lists the rules not added yet, e.g. "조건 추가". */\r
  readonly addLabel: string;\r
  /** Accessible name of a rule's remove button, e.g. (label) => \`\${label} 조건 삭제\`. */\r
  readonly removeLabel: (ruleLabel: string) => string;\r
  /** Announced result line, e.g. the audience size. */\r
  readonly renderResult: (matches: readonly T[]) => ReactNode;\r
}\r
\r
function applyRules<T>(items: readonly T[], rules: readonly Rule<T>[], mode: MatchMode) {\r
  if (rules.length === 0) return items;\r
  return items.filter((item) =>\r
    mode === "all" ? rules.every((rule) => rule.test(item)) : rules.some((rule) => rule.test(item)),\r
  );\r
}\r
\r
/**\r
 * Builds an audience from conditions. People add rules from a list, remove them one by one,\r
 * and switch between matching every rule (intersection) and matching at least one (union).\r
 * The result is recalculated on every change and announced through a status line.\r
 */\r
export function RuleBuilder<T>({\r
  items,\r
  rules,\r
  initialRuleIds = [],\r
  initialMode = "all",\r
  modeLabel,\r
  modeLabels,\r
  joinLabels,\r
  addLabel,\r
  removeLabel,\r
  renderResult,\r
}: RuleBuilderProps<T>) {\r
  const id = useId();\r
  const addButtonRef = useRef<HTMLButtonElement>(null);\r
  const [activeIds, setActiveIds] = useState<readonly string[]>(initialRuleIds);\r
  const [mode, setMode] = useState<MatchMode>(initialMode);\r
  const [menuOpen, setMenuOpen] = useState(false);\r
\r
  const activeRules = activeIds\r
    .map((ruleId) => rules.find((rule) => rule.id === ruleId))\r
    .filter((rule): rule is Rule<T> => rule !== undefined);\r
  const remaining = rules.filter((rule) => !activeIds.includes(rule.id));\r
  const matches = applyRules(items, activeRules, mode);\r
\r
  function add(ruleId: string) {\r
    setActiveIds((current) => [...current, ruleId]);\r
    setMenuOpen(false);\r
    addButtonRef.current?.focus();\r
  }\r
\r
  function remove(ruleId: string) {\r
    setActiveIds((current) => current.filter((active) => active !== ruleId));\r
    addButtonRef.current?.focus();\r
  }\r
\r
  return (\r
    <div className="space-y-3 text-sm">\r
      <fieldset>\r
        <legend className="mb-1.5 text-xs font-medium text-slate-500">{modeLabel}</legend>\r
        <div className="inline-flex rounded-lg bg-slate-100 p-0.5">\r
          {(["all", "any"] as const).map((value) => (\r
            <label\r
              key={value}\r
              className="cursor-pointer rounded-md px-3 py-1 text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
            >\r
              <input\r
                type="radio"\r
                name={\`\${id}-mode\`}\r
                value={value}\r
                checked={mode === value}\r
                onChange={() => setMode(value)}\r
                className="sr-only"\r
              />\r
              {modeLabels[value]}\r
            </label>\r
          ))}\r
        </div>\r
      </fieldset>\r
\r
      {activeRules.length > 0 && (\r
        <ul className="flex flex-wrap gap-1.5">\r
          {activeRules.map((rule, index) => (\r
            <li key={rule.id} className="flex items-center gap-1.5">\r
              {index > 0 && (\r
                <span aria-hidden="true" className="text-xs text-slate-400">\r
                  {joinLabels[mode]}\r
                </span>\r
              )}\r
              <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 py-0.5 pr-1 pl-2.5 text-blue-900">\r
                {rule.label}\r
                <button\r
                  type="button"\r
                  aria-label={removeLabel(rule.label)}\r
                  onClick={() => remove(rule.id)}\r
                  className="grid size-5 place-items-center rounded-full text-blue-700 hover:bg-blue-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
                >\r
                  <span aria-hidden="true">×</span>\r
                </button>\r
              </span>\r
            </li>\r
          ))}\r
        </ul>\r
      )}\r
\r
      <div\r
        className="relative"\r
        onKeyDown={(event) => {\r
          if (event.key !== "Escape" || !menuOpen) return;\r
          setMenuOpen(false);\r
          addButtonRef.current?.focus();\r
        }}\r
      >\r
        <button\r
          ref={addButtonRef}\r
          type="button"\r
          aria-expanded={menuOpen}\r
          aria-controls={\`\${id}-menu\`}\r
          disabled={remaining.length === 0}\r
          onClick={() => setMenuOpen((open) => !open)}\r
          className="inline-flex items-center gap-1 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-slate-400"\r
        >\r
          <span aria-hidden="true">+</span>\r
          {addLabel}\r
        </button>\r
        {menuOpen && (\r
          <ul\r
            id={\`\${id}-menu\`}\r
            className="absolute top-full left-0 z-10 mt-1 w-44 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"\r
          >\r
            {remaining.map((rule) => (\r
              <li key={rule.id}>\r
                <button\r
                  type="button"\r
                  onClick={() => add(rule.id)}\r
                  className="w-full px-3 py-1.5 text-left text-slate-700 hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"\r
                >\r
                  {rule.label}\r
                </button>\r
              </li>\r
            ))}\r
          </ul>\r
        )}\r
      </div>\r
\r
      <p role="status" className="rounded-lg bg-slate-50 px-3 py-2 text-slate-700">\r
        {renderResult(matches)}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};