
import { useState } from 'react'
import {
  ArrowUpRight,
  MonitorActivity,
  UserRoundStethoscope as Stethoscope,
  BoneFracture,
  ClipboardList,
} from 'lucide-react'
import { Link } from 'react-router'

import ultrasoundImage from '../assets/images/ultrasound-machine.png'
import xrayImage from '../assets/images/xray-machine.png'

import QuickEnquiryModal from './QuickEnquiryModal'

type BookingService = 'Consultation' | 'Second Opinion'

type ServicesProps = {
  onBookNow?: (service: BookingService) => void
}

function Services({ onBookNow }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<
    'Doctor Consultation' | 'Second Opinion' | null
  >(null)

  const handleBooking = (service: BookingService) => {
    if (onBookNow) {
      onBookNow(service)
      return
    }

    setSelectedService(
      service === 'Consultation' ? 'Doctor Consultation' : 'Second Opinion'
    )
  }

  return (
    <>
      <section
        id="services"
        className="bg-white px-6 py-16 md:px-8 lg:py-18"
      >
        <div className="mx-auto max-w-7xl">

          {/* Section heading */}
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-semibold tracking-[0.2em] text-yunova-teal">
              OUR SERVICES
            </span>

            <h2 className="mt-4 font-manrope text-3xl font-bold text-yunova-navy sm:text-4xl lg:text-5xl">
              Diagnostic services,
              <span className="text-yunova-teal"> made clearer.</span>
            </h2>

            <p className="mt-5 text-base leading-7 text-yunova-ink/70 sm:text-lg">
              Explore our diagnostic and consultation services,
              designed to support informed healthcare decisions.
            </p>
          </div>

          {/* Service cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

            {/* Ultrasound */}
            <article className="group relative isolate flex flex-col overflow-hidden rounded-3xl border border-yunova-navy/60 bg-yunova-navy p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yunova-teal/30 hover:shadow-xl">

              {/* Background image and fade */}
              <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56">
                <img
                  src={ultrasoundImage}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-yunova-navy/10 via-yunova-navy/25 to-yunova-navy" />
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yunova-teal/20 text-yunova-paper backdrop-blur-sm transition-colors group-hover:bg-yunova-paper group-hover:text-yunova-navy">
                <MonitorActivity size={27} strokeWidth={1.7} />
              </div>

              <h3 className="mt-7 font-manrope text-xl font-bold text-yunova-paper">
                Ultrasound
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-yunova-paper/70">
                Diagnostic imaging services to support the
                evaluation of various medical conditions.
              </p>

              <Link
                to="/services/ultrasound"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-yunova-paper transition-colors hover:text-yunova-paper/75"
              >
                Explore service
                <ArrowUpRight size={17} />
              </Link>
            </article>

            {/* X-ray */}
            <article className="group relative isolate flex flex-col overflow-hidden rounded-3xl border border-yunova-navy/10 bg-yunova-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yunova-teal/30 hover:shadow-xl">
              <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56">
                <img
                  src={xrayImage}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-yunova-paper/10 via-yunova-paper/55 to-yunova-paper" />
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yunova-teal/10 text-yunova-teal transition-colors group-hover:bg-yunova-teal group-hover:text-white">
                <BoneFracture size={27} strokeWidth={1.7} />
              </div>

              <h3 className="mt-7 font-manrope text-xl font-bold text-yunova-navy">
                X-ray
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-yunova-ink/70">
                Radiographic imaging to assist in examining
                bones, joints and other areas of the body.
              </p>

              <Link
                to="/services/x-ray"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-yunova-teal transition-colors hover:text-yunova-navy"
              >
                Explore service
                <ArrowUpRight size={17} />
              </Link>
            </article>

            {/* Consultation */}
            <article className="group flex flex-col rounded-3xl border border-yunova-navy/60 bg-yunova-navy p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yunova-teal/30 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yunova-teal/20 text-yunova-teal/80 transition-colors group-hover:bg-yunova-paper group-hover:text-yunova-navy">
                <Stethoscope size={27} strokeWidth={1.7} />
              </div>

              <h3 className="mt-7 font-manrope text-xl font-bold text-yunova-paper">
                Consultation
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-yunova-paper/70">
                Professional consultation to help you understand
                your diagnostic needs and next steps.
              </p>

              <button
                type="button"
                onClick={() => handleBooking('Consultation')}
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-yunova-paper transition-colors hover:text-yunova-paper/75"
              >
                Book consultation
                <ArrowUpRight size={17} />
              </button>
            </article>

            {/* Second Opinion */}
            <article className="group flex flex-col rounded-3xl border border-yunova-navy/10 bg-yunova-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yunova-teal/30 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yunova-teal/10 text-yunova-teal transition-colors group-hover:bg-yunova-teal group-hover:text-white">
                <ClipboardList size={27} strokeWidth={1.7} />
              </div>

              <h3 className="mt-7 font-manrope text-xl font-bold text-yunova-navy">
                Second Opinion
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-yunova-ink/70">
                Additional professional review of diagnostic
                findings to help you make informed decisions.
              </p>

              <button
                type="button"
                onClick={() => handleBooking('Second Opinion')}
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-yunova-teal transition-colors hover:text-yunova-navy"
              >
                Request review
                <ArrowUpRight size={17} />
              </button>
            </article>

          </div>
        </div>
      </section>

      <QuickEnquiryModal
        isOpen={selectedService !== null}
        enquiryType={selectedService ?? 'Doctor Consultation'}
        onClose={() => setSelectedService(null)}
      />
    </>
  )
}

export default Services
