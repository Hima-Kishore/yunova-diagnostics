
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { X, Send, CalendarDays, Clock3 } from 'lucide-react'

import {
  APPOINTMENT_TIME_SLOTS,
  getLocalDateString,
  getNextAppointmentSelection,
  formatAppointmentDate,
} from '../config/appointmentConfig'

import {
  isValidIndianMobile,
  WHATSAPP_NUMBER,
} from '../utils/whatsappEnquiry'


interface QuickEnquiryModalProps {
  isOpen: boolean
  enquiryType: 'Doctor Consultation' | 'Second Opinion'
  onClose: () => void
}

export default function QuickEnquiryModal({
  isOpen,
  enquiryType,
  onClose,
}: QuickEnquiryModalProps) {
  const historyEntryAdded = useRef(false)

  const closeModal = useCallback(() => {
    if (historyEntryAdded.current) {
      historyEntryAdded.current = false
      window.history.back()
    }

    onClose()
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return

    if (!historyEntryAdded.current) {
      window.history.pushState(
        { ...window.history.state, yunovaQuickEnquiry: true },
        ''
      )

      historyEntryAdded.current = true
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }

    const handlePopState = () => {
      if (historyEntryAdded.current) {
        historyEntryAdded.current = false
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('keydown', handleEscape)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [isOpen, onClose, closeModal])

  if (!isOpen) return null

  return (
    <QuickEnquiryModalContent
      enquiryType={enquiryType}
      onClose={closeModal}
    />
  )
}


interface QuickEnquiryModalContentProps {
  enquiryType: 'Doctor Consultation' | 'Second Opinion'
  onClose: () => void
}

function QuickEnquiryModalContent({
  enquiryType,
  onClose,
}: QuickEnquiryModalContentProps) {
  const initialSelection = getNextAppointmentSelection()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState(initialSelection.date)
  const [time, setTime] = useState(initialSelection.time)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Clear old validation errors when returning from WhatsApp.
  // Preserve all entered enquiry details.
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setErrors({})
      }
    }

    window.addEventListener('pageshow', handlePageShow)

    return () => {
      window.removeEventListener('pageshow', handlePageShow)
    }
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: Record<string, string> = {}

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!isValidIndianMobile(phone)) {
      nextErrors.phone = 'Enter a valid Indian mobile number.'
    }

    if (!date || date < getLocalDateString()) {
      nextErrors.date = 'Please select a valid appointment date.'
    }

    if (!time) {
      nextErrors.time = 'Please select a preferred time.'
    }

    if (message.length > 500) {
      nextErrors.message = 'Message cannot exceed 500 characters.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    const formattedMessage = [
      `YUNOVA Diagnostics – ${enquiryType} Request`,
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred date: ${formatAppointmentDate(date)}`,
      `Preferred time: ${APPOINTMENT_TIME_SLOTS.find((slot) => slot.value === time)?.label ?? time}`,
      '',
      'Message:',
      message.trim() || 'No additional message provided.',
      '',
      `I would like to request a ${enquiryType.toLowerCase()}.`,
      'Please contact me to confirm availability.',
    ].join('\n')

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`

    window.location.assign(whatsappUrl)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-yunova-navy/60 px-4 py-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-enquiry-title"
        className="relative my-auto w-full max-w-lg rounded-3xl bg-yunova-navy/05 backdrop-blur-lg border-2 border-yunova-white/55 p-6 text-yunova-ink shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry form"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-yunova-paper transition hover:bg-yunova-paper hover:text-yunova-navy"
        >
          <X size={22} />
        </button>

        <span className="text-sm font-semibold tracking-[0.18em] text-yunova-aqua">
          YUNOVA ENQUIRY
        </span>

        <h2
          id="quick-enquiry-title"
          className="mt-3 pr-10 font-manrope text-2xl font-bold text-yunova-paper"
        >
          {enquiryType}
        </h2>

        <p className="mt-2 text-sm leading-6 text-yunova-paper/70">
          Share your details and preferred appointment time.
          Our reception team will contact you to confirm availability.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="quick-name"
              className="mb-2 block text-sm font-semibold text-yunova-paper"
            >
              Your name
            </label>

            <input
              id="quick-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={80}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
            />

            {errors.name && (
              <p role="alert" className="mt-1 text-xs text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="quick-phone"
              className="mb-2 block text-sm font-semibold text-yunova-paper"
            >
              Phone number
            </label>

            <input
              id="quick-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Enter your mobile number"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
            />

            {errors.phone && (
              <p role="alert" className="mt-1 text-xs text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quick-date"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-yunova-paper"
              >
                <CalendarDays size={16} className="text-yunova-aqua" />
                Preferred date
              </label>

              <input
                id="quick-date"
                type="date"
                min={getLocalDateString()}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="w-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-yunova-ink outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
              />

              {errors.date && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.date}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="quick-time"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-yunova-paper"
              >
                <Clock3 size={16} className="text-yunova-aqua" />
                Preferred time
              </label>

              <select
                id="quick-time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm text-yunova-ink outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
              >
                {APPOINTMENT_TIME_SLOTS.map((slot) => (
                  <option key={slot.value} value={slot.value}>
                    {slot.label}
                  </option>
                ))}
              </select>

              {errors.time && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.time}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="quick-message"
              className="mb-2 block text-sm font-semibold text-yunova-paper"
            >
              Message <span className="font-normal text-yunova-paper/50">(optional)</span>
            </label>

            <textarea
              id="quick-message"
              rows={3}
              maxLength={500}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="How can we assist you?"
              className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
            />

            <div className="mt-1 flex justify-between">
              {errors.message ? (
                <p role="alert" className="text-xs text-red-600">
                  {errors.message}
                </p>
              ) : (
                <span />
              )}

              <span className="text-xs text-yunova-ink/40">
                {message.length}/500
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-yunova-aqua px-6 py-3.5 text-sm font-semibold text-yunova-ink transition-colors hover:bg-yunova-teal"
          >
            Continue to WhatsApp
            <Send size={16} />
          </button>

          <p className="text-center text-xs leading-5 text-yunova-paper/80">
            Your preferred slot is a request, not a confirmed appointment.
            Please avoid sharing sensitive medical information.
          </p>
        </form>
      </div>
    </div>
  )
}
