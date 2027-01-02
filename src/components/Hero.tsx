
import {
  ArrowRight,
  Activity,
  ScanLine,
  Stethoscope,
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-yunova-navy"
    >
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-8 lg:gap-16 lg:py-20">

        {/* Left: Hero content */}
        <div className="relative z-10 max-w-xl">

          <span className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-yunova-paper/40 bg-white/45 backdrop-blur-xl px-4 py-2 text-md font-medium text-yunova-paper">
            <span className="h-2 w-2 rounded-full bg-yunova-aqua" />
            YUNOVA
          </span>

          <h1 className="font-manrope text-4xl font-bold leading-tight tracking-tight text-yunova-paper sm:text-5xl lg:text-6xl">
            Diagnostic care,
            <span className="block text-yunova-aqua">
              with clarity.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-yunova-white sm:text-lg">
            A thoughtful approach to diagnostic services,
            focused on helping you take the next step in your
            healthcare journey.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="#services"
              className="inline-flex h-12 items-center gap-3 rounded-full bg-yunova-aqua/90 px-6 text-sm font-semibold text-white transition-colors hover:text-white/80 hover:bg-yunova-teal/90"
            >
              Explore Services
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-yunova-aqua px-6 text-sm font-semibold text-yunova-aqua bg-yunova-white transition-colors hover:border-yunova-aqua hover:text-teal hover:bg-yunova-white/80"
            >
              Contact Us
            </a>

          </div>
        </div>

        {/* Right: Visual composition */}
        <div className="relative mx-auto w-full max-w-[540px]">

          {/* Background decoration */}
          <div className="absolute -right-5 -top-2 h-40 w-40 rounded-full bg-yunova-aqua/60 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-yunova-aqua/50 blur-3xl" />

          {/* Main visual card */}
          <div className="relative aspect-[6/5] overflow-hidden rounded-[2rem] border-2 border-white/45 bg-white/55 p-5 shadow-[0_24px_70px_rgba(0,32,72,0.10)] sm:p-8">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold tracking-[0.8em] text-black">
                  YUNOVA
                </p>
                {/* <p className="mt-2 font-manrope text-md font-semibold text-yunova-navy/75">
                  Imaging &
                </p> */}
                <p className="mt-1 font-manrope text-lg font-semibold text-yunova-navy/90">
                  Imaging & Diagnostics
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yunova-paper/75 backdrop-blur-xl shadow-md text-yunova-aqua">
                <Activity size={22} />
              </div>
            </div>

            {/* Central graphic */}
            <div className="relative mt-6 flex h-[73%] items-center justify-center overflow-hidden border-2 border-black/35 rounded-3xl bg-gradient-to-br from-[#E5F4F3] via-[#F1F8F7] to-[#DCECEB]">

              <div className="absolute h-64 w-64 rounded-full border border-yunova-aqua/20" />
              <div className="absolute h-48 w-48 rounded-full border-2 border-yunova-aqua/15" />
              <div className="absolute h-32 w-32 rounded-full border-3 border-yunova-aqua/10" />

              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-xl">
                <ScanLine
                  size={36}
                  strokeWidth={1.3}
                  className="text-yunova-teal"
                />
              </div>

              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 shadow-sm">
                <Stethoscope size={16} className="text-yunova-teal" />
                <span className="text-xs font-medium text-yunova-navy">
                  Diagnostic Services
                </span>
              </div>

            </div>
          </div>

          {/* Floating service card */}
          <div className="absolute -left-4 top-[28%] flex items-center gap-3 rounded-2xl border border-white/55 backdrop-blur-sm backdrop-saturate-150 bg-yunova-navy/55 p-3 shadow-lg sm:-left-8 sm:p-3">
            <div className="flex md:h-10 md:w-10 h-8 w-8 items-center justify-center rounded-xl bg-yunova-paper text-yunova-teal">
              <ScanLine size={20} />
            </div>
            <div>
              <p className="text-xs md:text-sm font-semibold text-yunova-paper">
                Ultrasound
              </p>
              <p className="text-xs text-yunova-white/80">
                Diagnostic imaging
              </p>
            </div>
          </div>

          {/* Floating service card */}
          <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl border border-white/55 backdrop-blur-sm backdrop-saturate-150 bg-yunova-navy/55 p-3 shadow-lg sm:-right-5 sm:p-3">
            <div className="flex md:h-10 md:w-10 h-8 w-8 items-center justify-center rounded-xl bg-yunova-paper text-yunova-teal">
              <Activity size={20} />
            </div>
            <div>
              <p className="text-xs md:text-sm font-semibold text-yunova-paper">
                X-ray
              </p>
              <p className="text-xs text-yunova-white/80">
                Imaging services
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
