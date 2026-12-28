import type { FormEvent } from 'react'
import { Send } from 'lucide-react'

interface AppointmentFormProps {
  name: string
  phone: string
  message: string
  onNameChange: (value: string) => void
  onPhoneChange: (value: string) => void
  onMessageChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export default function AppointmentForm({
  name,
  phone,
  message,
  onNameChange,
  onPhoneChange,
  onMessageChange,
  onSubmit,
}: AppointmentFormProps) {
  return (
    <section className="rounded-2xl border border-yunova-ink/10 bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-yunova-teal">
          Appointment enquiry
        </p>

        <h2 className="font-manrope text-2xl font-semibold text-yunova-ink">
          Your details
        </h2>

        <p className="mt-2 text-sm leading-6 text-yunova-ink/60">
          Share your contact details so our reception team can get in touch.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="patient-name"
            className="mb-2 block text-sm font-medium text-yunova-ink"
          >
            Patient name
          </label>

          <input
            id="patient-name"
            type="text"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="Enter your name"
            required
            className="w-full rounded-xl border border-yunova-ink/15 px-4 py-3 text-sm text-yunova-ink outline-none transition placeholder:text-yunova-ink/35 focus:border-yunova-teal"
          />
        </div>

        <div>
          <label
            htmlFor="patient-phone"
            className="mb-2 block text-sm font-medium text-yunova-ink"
          >
            Phone number
          </label>

          <input
            id="patient-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(event) => onPhoneChange(event.target.value)}
            placeholder="Enter your phone number"
            required
            className="w-full rounded-xl border border-yunova-ink/15 px-4 py-3 text-sm text-yunova-ink outline-none transition placeholder:text-yunova-ink/35 focus:border-yunova-teal"
          />
        </div>

        <div>
          <label
            htmlFor="patient-message"
            className="mb-2 block text-sm font-medium text-yunova-ink"
          >
            Additional message <span className="text-yunova-ink/40">(Optional)</span>
          </label>

          <textarea
            id="patient-message"
            value={message}
            onChange={(event) => onMessageChange(event.target.value)}
            placeholder="Anything else you would like us to know?"
            rows={4}
            className="w-full resize-y rounded-xl border border-yunova-ink/15 px-4 py-3 text-sm text-yunova-ink outline-none transition placeholder:text-yunova-ink/35 focus:border-yunova-teal"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-yunova-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-yunova-teal"
        >
          Send appointment enquiry
          <Send size={16} />
        </button>

        <p className="text-xs leading-5 text-yunova-ink/50">
          Your enquiry will be sent through WhatsApp. Please avoid including
          sensitive medical information.
        </p>
      </form>
    </section>
  )
}