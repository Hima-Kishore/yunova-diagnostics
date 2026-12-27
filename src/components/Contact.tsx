
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Clock,
  Send,
} from 'lucide-react'

function Contact() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Form submission integration can be added later.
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
            Have a question or need assistance with an appointment?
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
              for service enquiries and appointment assistance.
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

          {/* Enquiry form */}
          <div className="rounded-3xl bg-white p-6 text-yunova-ink shadow-2xl sm:p-9">
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] text-yunova-teal">
                SEND AN ENQUIRY
              </span>

              <h3 className="mt-3 font-manrope text-2xl font-bold text-yunova-navy">
                Let's start a conversation.
              </h3>

              <p className="mt-2 text-sm leading-6 text-yunova-ink/60">
                Fill in your details and our team will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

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
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
                />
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
                  required
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="mb-2 block text-sm font-semibold text-yunova-navy"
                >
                  How can we help?
                </label>

                <select
                  id="contact-service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-yunova-ink outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
                >
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  <option value="Ultrasound">Ultrasound</option>
                  <option value="Digital X-ray">Digital X-ray</option>
                  <option value="Doctor Consultation">Doctor Consultation</option>
                  <option value="Second Opinion">Second Opinion</option>
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-yunova-navy"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="How can we assist you?"
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-yunova-teal focus:ring-2 focus:ring-yunova-teal/10"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-yunova-navy px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-yunova-teal"
              >
                Send enquiry
                <Send size={16} />
              </button>

              <p className="text-center text-xs leading-5 text-yunova-ink/50">
                Please do not include sensitive medical information
                in this form.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
