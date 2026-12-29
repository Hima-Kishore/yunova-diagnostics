
import type { FormEvent } from 'react'
import { Send, CalendarDays, Clock3 } from 'lucide-react'

import {
  APPOINTMENT_TIME_SLOTS,
  getLocalDateString,
} from '../../../config/appointmentConfig'

interface AppointmentFormProps {
  name: string
  phone: string
  date: string
  time: string
  message: string
  onNameChange: (value: string) => void
  onPhoneChange: (value: string) => void
  onDateChange: (value: string) => void
  onTimeChange: (value: string) => void
  onMessageChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  isSubmitting: boolean
}

export default function AppointmentForm({
  name,
  phone,
  date,
  time,
  message,
  onNameChange,
  onPhoneChange,
  onDateChange,
  onTimeChange,
  onMessageChange,
  onSubmit,
  isSubmitting,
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
          Share your contact details and preferred appointment slot.
          Our reception team will contact you to confirm availability.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-5">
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
            maxLength={80}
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="patient-date"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-yunova-ink"
            >
              <CalendarDays size={16} className="text-yunova-teal" />
              Preferred date
            </label>

            <input
              id="patient-date"
              type="date"
              min={getLocalDateString()}
              value={date}
              onChange={(event) => onDateChange(event.target.value)}
              required
              className="w-full min-w-0 rounded-xl border border-yunova-ink/15 bg-white px-3 py-3 text-sm text-yunova-ink outline-none transition focus:border-yunova-teal"
            />
          </div>

          <div>
            <label
              htmlFor="patient-time"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-yunova-ink"
            >
              <Clock3 size={16} className="text-yunova-teal" />
              Preferred time
            </label>

            <select
              id="patient-time"
              value={time}
              onChange={(event) => onTimeChange(event.target.value)}
              required
              className="w-full rounded-xl border border-yunova-ink/15 bg-white px-3 py-3 text-sm text-yunova-ink outline-none transition focus:border-yunova-teal"
            >
              {APPOINTMENT_TIME_SLOTS.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="patient-message"
            className="mb-2 block text-sm font-medium text-yunova-ink"
          >
            Additional message{' '}
            <span className="text-yunova-ink/40">(Optional)</span>
          </label>

          <textarea
            id="patient-message"
            value={message}
            onChange={(event) => onMessageChange(event.target.value)}
            placeholder="Anything else you would like us to know?"
            rows={4}
            maxLength={500}
            className="w-full resize-y rounded-xl border border-yunova-ink/15 px-4 py-3 text-sm text-yunova-ink outline-none transition placeholder:text-yunova-ink/35 focus:border-yunova-teal"
          />

          <p className="mt-1 text-right text-xs text-yunova-ink/40">
            {message.length}/500
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-yunova-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-yunova-teal disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Opening WhatsApp...' : 'Send appointment enquiry'}
          <Send size={16} />
        </button>

        <p className="text-xs leading-5 text-yunova-ink/50">
          Your preferred date and time are subject to confirmation by our
          reception team. Please avoid including sensitive medical information.
        </p>
      </form>
    </section>
  )
}
