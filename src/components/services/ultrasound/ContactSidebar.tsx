import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'

const PHONE_NUMBER = '+91 9666372444'
const WHATSAPP_LINK = 'https://wa.me/919666372444'

export default function ContactSidebar() {
  return (
    <aside className="space-y-5">
      <div className="rounded-2xl bg-yunova-navy p-6 text-white sm:p-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-yunova-aqua">
          Need assistance?
        </p>

        <h2 className="font-manrope text-2xl font-semibold">
          We are here to help.
        </h2>

        <p className="mt-3 text-sm leading-6 text-white/65">
          Contact our reception team for examination-related enquiries and
          appointment assistance.
        </p>

        <div className="mt-6 space-y-4">
          <a
            href="tel:+919666372444"
            className="flex items-center gap-3 text-sm transition hover:text-yunova-aqua"
          >
            <Phone size={18} className="shrink-0 text-yunova-aqua" />
            {PHONE_NUMBER}
          </a>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-sm transition hover:text-yunova-aqua"
          >
            <MessageCircle size={18} className="shrink-0 text-yunova-aqua" />
            WhatsApp reception
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-yunova-ink/10 bg-white p-6 sm:p-7">
        <div className="flex items-start gap-3">
          <MapPin size={20} className="mt-1 shrink-0 text-yunova-teal" />

          <div>
            <h3 className="font-manrope font-semibold text-yunova-ink">
              Visit YUNOVA
            </h3>

            <p className="mt-2 text-sm leading-6 text-yunova-ink/60">
              <p>H.No 5-4-45/1, Ground Floor,</p>
              <p>Beside Sukhibhava Super Speciality Hospital,</p>
              <p>S.S balaji hospital lane,</p>
              <p>Dwaraka Nagar, Khaleelwadi,</p>
              <p>Nizamabad, Telangana 503003.</p>
            </p>
          </div>
        </div>

        <div className="my-5 border-t border-yunova-ink/10" />

        <div className="flex items-start gap-3">
          <Clock size={20} className="mt-1 shrink-0 text-yunova-teal" />

          <div>
            <h3 className="font-manrope font-semibold text-yunova-ink">
              Appointment confirmation
            </h3>

            <p className="mt-2 text-sm leading-6 text-yunova-ink/60">
              Sending an enquiry does not confirm an appointment. Our
              reception team will contact you to discuss and confirm it.
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}