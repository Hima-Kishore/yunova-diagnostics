import { useState } from 'react'
import type { FormEvent } from 'react'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

import UltrasoundHero from '../../components/services/ultrasound/UltrasoundHero'
import ExaminationSelector from '../../components/services/ultrasound/ExaminationSelector'
import AppointmentForm from '../../components/services/ultrasound/AppointmentForm'
import ContactSidebar from '../../components/services/ultrasound/ContactSidebar'

import { examinationGroups } from '../../data/ultrasoundExaminations'

const WHATSAPP_NUMBER = '919959898895'

export default function Ultrasound() {
  const [selectedExaminations, setSelectedExaminations] = useState<string[]>([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  const handleExaminationToggle = (examination: string) => {
    setSelectedExaminations((current) =>
      current.includes(examination)
        ? current.filter((item) => item !== examination)
        : [...current, examination],
    )
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (selectedExaminations.length === 0) {
      window.alert('Please select at least one examination.')
      return
    }

    const normalizedPhone = phone.replace(/\D/g, '')

    if (
      normalizedPhone.length !== 10 &&
      !(normalizedPhone.length === 12 && normalizedPhone.startsWith('91'))
    ) {
      window.alert('Please enter a valid 10-digit phone number.')
      return
    }

    const enquiryMessage = [
      'Hello YUNOVA, I would like to enquire about an ultrasound appointment.',
      '',
      `Patient name: ${name}`,
      `Phone number: ${phone}`,
      '',
      'Selected examinations:',
      ...selectedExaminations.map((item) => `- ${item}`),
      '',
      `Additional message: ${message.trim() || 'None'}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryMessage)}`

    window.location.href = whatsappUrl
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-yunova-paper">
        <UltrasoundHero />

        <section className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-[1.5fr_0.85fr] lg:gap-10">
            <div className="space-y-10">
              <ExaminationSelector
                groups={examinationGroups}
                selectedExaminations={selectedExaminations}
                onToggle={handleExaminationToggle}
              />

              <AppointmentForm
                name={name}
                phone={phone}
                message={message}
                onNameChange={setName}
                onPhoneChange={setPhone}
                onMessageChange={setMessage}
                onSubmit={handleSubmit}
              />
            </div>

            <div className="lg:sticky lg:top-28">
              <ContactSidebar />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}