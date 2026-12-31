
import {
  ArrowUpRight,
  MapPin,
  Phone,
  MessageCircle,
  MoveUpRight,
} from 'lucide-react'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-yunova-navy/85 text-white">

      {/* Decorative background accents */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border border-white/[0.04]" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-yunova-aqua/10" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

        {/* Top section */}
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-10 lg:py-20">

          {/* Brand */}
          <div>
            <a href="/#home" className="inline-flex flex-col">
              <span className="font-manrope text-3xl font-extrabold tracking-tight">
                YUNOVA<span className="text-yunova-aqua">.</span>
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.24em] text-white/50">
                ADVANCED IMAGING & DIAGNOSTICS
              </span>
            </a>

            <p className="mt-7 max-w-sm text-sm leading-7 text-white/60">
              Thoughtful diagnostic imaging and consultation, with a focus
              on clarity, care and a welcoming patient experience.
            </p>

            <a
              href="/#contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-yunova-aqua transition-all hover:gap-3"
            >
              Get in touch
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-manrope text-sm font-bold tracking-wide">
              Explore
            </h3>

            <div className="mt-7 flex flex-col items-start gap-4 text-sm text-white/60">
              <a href="/#services" className="transition-colors hover:text-yunova-aqua">
                Our Services
              </a>
              <a href="/#about" className="transition-colors hover:text-yunova-aqua">
                About YUNOVA
              </a>
              <a href="/#doctor" className="transition-colors hover:text-yunova-aqua">
                Our Radiologist
              </a>
              <a href="/#contact" className="transition-colors hover:text-yunova-aqua">
                Contact Us
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-manrope text-sm font-bold tracking-wide">
              Our Services
            </h3>

            <div className="mt-7 flex flex-col items-start gap-4 text-sm text-white/60">
              <a href="/services/ultrasound" className="transition-colors hover:text-yunova-aqua">
                Ultrasound
              </a>
              <a href="/services/x-ray" className="transition-colors hover:text-yunova-aqua">
                Digital X-ray
              </a>
              <a href="/#contact" className="transition-colors hover:text-yunova-aqua">
                Doctor/Radiologist Consultation
              </a>
              <a href="/#contact" className="transition-colors hover:text-yunova-aqua">
                Second Opinion/Review scans
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-manrope text-sm font-bold tracking-wide">
              Visit & Contact
            </h3>

            <div className="mt-7 space-y-5">

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-yunova-aqua" />
                <p className="text-sm leading-6 text-white/60">
                  H.No 5-4-45/1, Ground Floor,
                  Beside Sukhibhava Super Speciality Hospital,
                  S.S balaji hospital lane, Dwaraka Nagar,
                  Khaleelwadi, Nizamabad,
                  Telangana 503003.
                </p>
              </div>

              <a
                href="tel:+919666372444"
                className="group flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-yunova-aqua"
              >
                <Phone size={17} className="shrink-0 text-yunova-aqua" />
                +91 9666372444
              </a>

              <a
                href="https://wa.me/919666372444"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-yunova-aqua"
              >
                <MessageCircle size={17} className="shrink-0 text-yunova-aqua" />
                Chat on WhatsApp
                <MoveUpRight size={13} />
              </a>

            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs leading-6 text-white/40">
            © {year} YUNOVA Advanced Imaging & Diagnostics.
            All rights reserved.
          </p>

          <a
            className="inline-flex items-center gap-2 text-xs text-white/40 transition-colors"
          >
            Designed & Managed by <span className="font-bold text-yunova-paper/65 hover:text-yunova-aqua">Hima Kishore</span>
            <ArrowUpRight size={13} />
          </a>

        </div>
      </div>
    </footer>
  )
}

export default Footer
