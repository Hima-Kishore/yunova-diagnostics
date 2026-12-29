import { ArrowLeft, ScanLine } from 'lucide-react'
import { Link } from 'react-router'

export default function XRayHero() {
  return (
    <section className="bg-yunova-navy px-5 pb-12 pt-32 text-white sm:px-8 lg:px-12 lg:pb-16">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-yunova-aqua"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3 text-yunova-aqua">
            <ScanLine size={22} />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Diagnostic Imaging
            </span>
          </div>

          <h1 className="font-manrope text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Digital
            <span className="text-yunova-aqua"> X-ray</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            Select the body part or examination you would like to enquire
            about and send your request to our reception team.
          </p>
        </div>
      </div>
    </section>
  )
}