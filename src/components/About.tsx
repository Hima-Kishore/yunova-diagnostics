
import { useEffect, useState } from 'react'
import {
  HeartHandshake,
  ScanLine,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

import ultrasoundImage from '../assets/images/ultrasound-machine.png'
import xrayImage from '../assets/images/xray-machine.png'

const aboutImages = [
  {
    src: ultrasoundImage,
    alt: 'Ultrasound diagnostic equipment at YUNOVA',
  },
  {
    src: xrayImage,
    alt: 'X-ray diagnostic equipment at YUNOVA',
  },
]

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
  const [activeImage, setActiveImage] = useState(0)
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % aboutImages.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      id="about"
      className="overflow-hidden bg-yunova-aqua px-6 py-20 md:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Left: Auto-rotating image carousel */}
        <div className="mx-auto w-full max-w-[540px]">

          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-yunova-navy">

            {/* Carousel images with smooth crossfade */}
            {aboutImages.map((image, index) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                aria-hidden={activeImage !== index}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                  activeImage === index ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}

            {/* Bottom gradient */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-yunova-navy/90 via-yunova-navy/15 to-transparent" />

            {/* YUNOVA branding */}
            <div className="absolute bottom-10 left-0 right-0 text-center">
              <p className="font-manrope text-lg font-bold text-white">
                YUNOVA
              </p>
              <p className="text-sm text-white/75">
                Advanced Imaging & Diagnostics
              </p>
            </div>

            {/* Bottom-centred slide indicators */}
            {aboutImages.length > 1 && (
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {aboutImages.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show image ${index + 1}`}
                    aria-current={activeImage === index ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      activeImage === index
                        ? 'w-7 bg-white'
                        : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            )}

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
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/35 bg-yunova-paper/40 text-yunova-paper">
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
