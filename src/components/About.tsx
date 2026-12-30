
import {
  HeartHandshake,
  ScanLine,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

const values = [
  {
    icon: HeartHandshake,
    title: 'Patient-first',
    description: 'A considerate visit and clear guidance.',
  },
  {
    icon: ScanLine,
    title: 'Imaging focus',
    description: 'Ultrasound, Doppler and X-ray services.',
  },
  {
    icon: MapPin,
    title: 'Local access',
    description: 'Conveniently located in Nizamabad.',
  },
]

function About() {
  return (
    <section
      id="about"
      className="overflow-hidden bg-yunova-aqua px-6 py-20 md:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Left: Visual composition */}
        <div className="relative mx-auto w-full max-w-[540px]">

          <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#DCEFED] via-[#EAF5F3] to-[#D5E8E8]">

            {/* Decorative circles */}
            <div className="absolute h-80 w-80 rounded-full border border-yunova-teal/10" />
            <div className="absolute h-64 w-64 rounded-full border border-yunova-teal/15" />
            <div className="absolute h-44 w-44 rounded-full border border-yunova-teal/20" />

            <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-xl">
              <ScanLine
                size={48}
                strokeWidth={1.3}
                className="text-yunova-teal"
              />
            </div>

            <div className="absolute bottom-6 left-6">
              <p className="font-manrope text-lg font-bold text-yunova-navy">
                YUNOVA
              </p>
              <p className="text-sm text-yunova-ink/70">
                Advanced Imaging & Diagnostics
              </p>
            </div>
          </div>

          {/* Location card */}
          <div className="absolute md:-bottom-3 md:-right-3 flex items-center gap-3 rounded-2xl border border-white/65 bg-white/35 backdrop-blur-sm backdrop-saturate-120 md:p-4 p-2 shadow-lg -bottom-7 -right-4">
            <div className="flex md:h-11 md:w-11 h-9 w-9 items-center justify-center rounded-xl bg-yunova-teal/10 text-yunova-teal">
              <MapPin size={21} />
            </div>

            <div>
              <p className="text-sm font-semibold text-yunova-navy">
                Nizamabad
              </p>
              <p className="text-xs text-yunova-ink/80">
                Telangana, India
              </p>
            </div>
          </div>
        </div>

        {/* Right: About content */}
        <div className="pt-5 lg:pt-0">

          <span className="text-md font-bold tracking-[0.2em] text-yunova-white">
            ABOUT YUNOVA
          </span>

          <h2 className="mt-4 font-manrope text-3xl font-bold leading-tight text-yunova-navy sm:text-4xl lg:text-5xl">
            Seeing beyond
            <span className="text-yunova-white"> the surface.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-yunova-ink">
            YUNOVA Advanced Imaging & Diagnostics is a diagnostic
            imaging centre in Dwaraka Nagar, Nizamabad, Telangana.
          </p>

          <p className="mt-4 text-base leading-8 text-yunova-paper/75">
            Our focus is to make diagnostic imaging accessible
            through a welcoming patient experience, clear
            communication and careful attention at every step —
            from enquiry and preparation to examination and reporting.
          </p>

          {/* Values */}
          <div className="mt-9 grid gap-5 sm:grid-cols-3 lg:grid-cols-1">

            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yunova-paper/40 text-yunova-paper border border-white/35">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h3 className="font-manrope text-base font-bold text-yunova-navy">
                      {value.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-yunova-ink/65">
                      {value.description}
                    </p>
                  </div>
                </div>
              )
            })}

          </div>

          <a
            href={`${import.meta.env.BASE_URL}#contact`}
            className="mt-9 inline-flex items-center gap-2 text-md font-semibold text-yunova-navy transition-colors hover:text-yunova-navy/60"
          >
            Get in touch
            <ArrowUpRight size={20} />
          </a>

        </div>
      </div>
    </section>
  )
}

export default About