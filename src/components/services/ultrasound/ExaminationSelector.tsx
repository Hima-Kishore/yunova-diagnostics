
import { Check, ClipboardList } from 'lucide-react'
import type { ExaminationGroup } from '../../../data/ultrasoundExaminations'

interface ExaminationSelectorProps {
  groups: ExaminationGroup[]
  selectedExaminations: string[]
  onToggle: (examination: string) => void
  onSubcategoryToggle?: (
    examination: string,
    subcategory: string
  ) => void
}

export default function ExaminationSelector({
  groups,
  selectedExaminations,
  onToggle,
  onSubcategoryToggle,
}: ExaminationSelectorProps) {
  return (
    <section>
      <div className="mb-7">
        <div className="mb-3 flex items-center gap-3 text-yunova-teal">
          <ClipboardList size={21} />
          <span className="text-xs font-semibold uppercase tracking-[0.18em]">
            Select Examinations
          </span>
        </div>

        <h2 className="font-manrope text-2xl font-semibold text-yunova-ink sm:text-3xl">
          What examination do you need?
        </h2>

        <p className="mt-2 text-sm leading-6 text-yunova-ink/60">
          Select one or more examinations from the categories below.
        </p>
      </div>

      <div className="space-y-7">
        {groups.map((group) => (
          <div key={group.title}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-manrope text-lg font-semibold text-yunova-ink">
                {group.title}
              </h3>

              <span className="text-xs text-yunova-ink/50">
                {group.examinations.length} options
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {group.examinations.map((item) => {
                const examination =
                  typeof item === 'string' ? item : item.name

                const subcategories =
                  typeof item === 'string' ? undefined : item.subcategories

                const isSelected =
                  selectedExaminations.includes(examination)

                return (
                  <div
                    key={examination}
                    className={`rounded-xl border transition-colors ${
                      isSelected
                        ? 'border-yunova-teal bg-yunova-teal/5'
                        : 'border-yunova-ink/10 bg-white hover:border-yunova-teal/50'
                    }`}
                  >
                    {/* Main examination */}
                    <label className="flex cursor-pointer items-start gap-3 p-3.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggle(examination)}
                        className="sr-only"
                      />

                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          isSelected
                            ? 'border-yunova-teal bg-yunova-teal text-white'
                            : 'border-yunova-ink/25 bg-white'
                        }`}
                      >
                        {isSelected && (
                          <Check size={13} strokeWidth={3} />
                        )}
                      </span>

                      <span className="text-sm leading-5 text-yunova-ink">
                        {examination}
                      </span>
                    </label>

                    {/* Expandable subcategories */}
                    {isSelected && subcategories && onSubcategoryToggle && (
                      <div className="ml-8 mr-3 mb-3 border-l-2 border-yunova-teal/20 pl-3">
                        <p className="mb-2 text-xs font-medium text-yunova-ink/55">
                          Select option
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {subcategories.map((subcategory) => {
                            const subcategoryKey =
                              `${examination} — ${subcategory}`

                            const isSubcategorySelected =
                              selectedExaminations.includes(subcategoryKey)

                            return (
                              <label
                                key={subcategory}
                                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-colors ${
                                  isSubcategorySelected
                                    ? 'border-yunova-teal bg-yunova-teal/10'
                                    : 'border-yunova-ink/10 bg-white hover:border-yunova-teal/40'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isSubcategorySelected}
                                  onChange={() =>
                                    onSubcategoryToggle(
                                      examination,
                                      subcategory
                                    )
                                  }
                                  className="sr-only"
                                />

                                <span
                                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition ${
                                    isSubcategorySelected
                                      ? 'border-yunova-teal bg-yunova-teal'
                                      : 'border-yunova-ink/30 bg-white'
                                  }`}
                                >
                                  {isSubcategorySelected && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                  )}
                                </span>

                                <span className="text-xs font-medium text-yunova-ink">
                                  {subcategory}
                                </span>
                              </label>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Selected examinations */}
      {selectedExaminations.length > 0 && (
        <div className="mt-7 rounded-xl border border-yunova-teal/20 bg-yunova-teal/5 p-4">
          <p className="text-sm font-semibold text-yunova-ink">
            Selected examinations ({selectedExaminations.length})
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {selectedExaminations.map((examination) => (
              <span
                key={examination}
                className="rounded-full bg-white px-3 py-1.5 text-xs text-yunova-ink"
              >
                {examination}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
