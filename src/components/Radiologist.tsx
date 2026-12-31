
import {
  Award,
  GraduationCap,
  Stethoscope,
//   MapPin,
  ArrowUpRight,
} from 'lucide-react'

const qualifications = [
  {
    title: 'MBBS, MD Radiodiagnosis',
    description: 'Medical qualifications',
    icon: GraduationCap,
  },
  {
    title: 'ACFRG',
    description: 'Advanced Certification in Fetal Radiology & Genetics',
    institution: 'IRIA, Delhi',
    icon: Award,
  },
  {
    title: 'GIUC',
    description: 'Gynaecology & Infertility Ultrasound Certificate Course',
    institution: 'Nagpur',
    icon: Award,
  },
  {
    title: 'Certification in IBUS',
    description: 'Intestinal Bowel Ultrasound',
    institution: 'IBD Center, AIG Hospitals, Hyderabad',
    icon: Award,
  },
  {
    title: 'Mini Fellowship',
    description: 'Interventional Radiology',
    institution: 'Apollo Hospitals, Hyderabad',
    icon: Stethoscope,
  },
]

function Radiologist() {
  return (
    <section
      id="doctor"
      className="bg-white px-6 py-20 md:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E3F0EF] via-[#F0F7F6] to-[#D8E9E8]">

            {/* Decorative elements */}
            <div className="absolute h-96 w-96 rounded-full border border-yunova-teal/10" />
            <div className="absolute h-80 w-80 rounded-full border border-yunova-teal/15" />
            <div className="absolute h-64 w-64 rounded-full border border-yunova-teal/20" />

            <div className="relative flex flex-col items-center gap-3 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-lg">
                <Stethoscope
                  size={42}
                  strokeWidth={1.3}
                  className="text-yunova-teal"
                />
              </div>
              <p className="font-manrope text-sm font-semibold tracking-wide text-yunova-navy">
                DOCTOR PORTRAIT
              </p>
              <p className="text-xs text-yunova-ink/60">
                Photograph will be added here
              </p>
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
          {/* <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-lg sm:right-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yunova-teal/10 text-yunova-teal">
              <MapPin size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold text-yunova-navy">
                Nizamabad
              </p>
              <p className="text-xs text-yunova-ink/60">
                Telangana, India
              </p>
            </div>
          </div> */}
        </div>

        {/* Doctor profile */}
        <div className="pt-5 lg:pt-0">
          <span className="text-sm font-semibold tracking-[0.2em] text-yunova-teal">
            MEET OUR RADIOLOGIST
          </span>

          <h2 className="mt-4 font-manrope text-3xl font-bold leading-tight text-yunova-navy sm:text-4xl lg:text-5xl">
            Dr. Gugloth
            <span className="text-yunova-teal"> Mukesh Nayak</span>
          </h2>

          <p className="mt-3 font-manrope text-base font-semibold text-yunova-teal">
            Consultant Radiologist
          </p>

          <p className="mt-6 text-base leading-8 text-yunova-ink/75">
            Providing patient-focused diagnostic imaging, supported by
            specialist radiology expertise, in the heart of Indur
            (Nizamabad).
          </p>

          {/* Qualifications */}
          <div className="mt-9">
            <h3 className="font-manrope text-lg font-bold text-yunova-navy">
              Qualifications & Certifications
            </h3>

            <div className="mt-5 space-y-5">
              {qualifications.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yunova-teal/10 text-yunova-teal">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>

                    <div>
                      <h4 className="font-manrope text-base font-bold text-yunova-navy">
                        {item.title}
                      </h4>

                      {item.description !== 'Medical qualifications' && (
                        <p className="mt-1 text-sm leading-6 text-yunova-ink/70">
                          {item.description}
                        </p>
                      )}

                      {item.institution && (
                        <p className="mt-1 text-xs font-medium text-yunova-teal">
                          {item.institution}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <a
            href={`${import.meta.env.BASE_URL}#contact`}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-yunova-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-yunova-teal"
          >
            Request a consultation
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Radiologist
