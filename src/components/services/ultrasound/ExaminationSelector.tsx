import { Check, ClipboardList } from 'lucide-react'
import type { ExaminationGroup } from '../../../data/ultrasoundExaminations'

interface ExaminationSelectorProps {
  groups: ExaminationGroup[]
  selectedExaminations: string[]
  onToggle: (examination: string) => void
}

export default function ExaminationSelector({
  groups,
  selectedExaminations,
  onToggle,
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
              {group.examinations.map((examination) => {
                const isSelected =
                  selectedExaminations.includes(examination)

                return (
                  <label
                    key={examination}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                      isSelected
                        ? 'border-yunova-teal bg-yunova-teal/5'
                        : 'border-yunova-ink/10 bg-white hover:border-yunova-teal/50'
                    }`}
                  >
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
                      {isSelected && <Check size={13} strokeWidth={3} />}
                    </span>

                    <span className="text-sm leading-5 text-yunova-ink">
                      {examination}
                    </span>
                  </label>
                )
              })}
            </div>
          </div>
        ))}
      </div>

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