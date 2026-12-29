
import { useState, type FormEvent } from 'react'
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Clock,
  Send,
} from 'lucide-react'

import {
  isValidIndianMobile,
  openWhatsAppEnquiry,
} from '../utils/whatsappEnquiry'

function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) return

    const nextErrors: Record<string, string> = {}

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!isValidIndianMobile(phone)) {
      nextErrors.phone = 'Please enter a valid Indian mobile number.'
    }

    if (message.length > 500) {
      nextErrors.message = 'Message cannot exceed 500 characters.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    const enquiryMessage = [
      'YUNOVA Diagnostics – General Enquiry',
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      '',
      'Message:',
      message.trim() || 'I have a few doubts regarding YUNOVA Diagnostics and would like someone from the centre to contact me and clarify my queries.',
      '',
      'Please contact me regarding my enquiry.',
    ].join('\n')

    setIsSubmitting(true)
    openWhatsAppEnquiry(enquiryMessage)
  }

  return (
    <section
      id="contact"
      className="bg-yunova-navy px-6 py-20 text-white md:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="max-w-2xl">
          <span className="text-sm font-semibold tracking-[0.2em] text-yunova-aqua">
            CONTACT YUNOVA
          </span>

          <h2 className="mt-4 font-manrope text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            How can we
            <span className="text-yunova-aqua"> help you?</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-white/70">
            Have a question or need assistance?
            Get in touch with our team. We’ll be happy to help.
          </p>
        </div>

        {/* Main content */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Contact information */}
          <div>
            <h3 className="font-manrope text-xl font-bold">
              Get in touch
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/65">
              Reach out to YUNOVA Advanced Imaging & Diagnostics
              for general enquiries and assistance.
            </p>

            <div className="mt-9 space-y-7">

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-yunova-aqua">
                  <MapPin size={22} />
                </div>

                <div>
                  <h4 className="font-manrope font-semibold">
                    Visit us
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-white/65">
                    Dwaraka Nagar, SS Balaji Hospital Lane,
                    beside Sukhibhawa Hospitals, Nizamabad,
                    Telangana.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-yunova-aqua">
                  <Phone size={22} />
                </div>

                <div>
                  <h4 className="font-manrope font-semibold">
                    Call reception
                  </h4>

                  <a
                    href="tel:+919959898895"
                    className="mt-2 inline-block text-sm text-white/65 transition-colors hover:text-yunova-aqua"
                  >
                    +91 99598 98895
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-yunova-aqua">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h4 className="font-manrope font-semibold">
                    WhatsApp
                  </h4>

                  <a
                    href="https://wa.me/919959898895"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-yunova-aqua"
                  >
                    Chat with our team
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              {/* Appointment note */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3 text-yunova-aqua">
                  <Clock size={19} />
                  <h4 className="font-manrope text-sm font-semibold text-white">
                    Appointment confirmation
                  </h4>
                </div>

                <p className="mt-3 text-sm leading-7 text-white/65">
                  Appointment requests are subject to availability.
                  Our reception team will contact you by phone or
                  WhatsApp to confirm your appointment.
                </p>
              </div>
            </div>
          </div>

          {/* General enquiry form */}
          <div className="rounded-3xl bg-white p-6 text-yunova-ink shadow-2xl sm:p-9">
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] text-yunova-teal">
                GENERAL ENQUIRY
              </span>

              <h3 className="mt-3 font-manrope text-2xl font-bold text-yunova-navy">
                Let's start a conversation.
              </h3>

              <p className="mt-2 text-sm leading-6 text-yunova-ink/60">
                Have a question about our centre or services?
                Share your details and our team will reach out.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-yunova-navy"
                >
                  Your name
                </label>

                <input
                  id="contact-name"
                  name="name"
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
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-semibold text-yunova-navy"
                >
                  Phone number
                </label>

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
                />

                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-yunova-navy"
                >
                  Your message{' '}
                  <span className="font-normal text-yunova-ink/50">
                    (Optional)
                  </span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={500}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell us how we can assist you..."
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
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-yunova-navy px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-yunova-teal disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Opening WhatsApp...' : 'Continue to WhatsApp'}
                <Send size={16} />
              </button>

              <p className="text-center text-xs leading-5 text-yunova-ink/50">
                WhatsApp will open with your enquiry. Please review and
                send the message. Do not include sensitive medical information.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
