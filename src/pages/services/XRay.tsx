
import { useState, useEffect, type FormEvent } from 'react'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

import XRayHero from '../../components/services/xray/XRayHero'
import ExaminationSelector from '../../components/services/ultrasound/ExaminationSelector'
import AppointmentForm from '../../components/services/ultrasound/AppointmentForm'
import ContactSidebar from '../../components/services/ultrasound/ContactSidebar'

import { xrayExaminationGroups } from '../../data/xrayExaminations'

import {
  getNextAppointmentSelection,
  formatAppointmentDate,
  APPOINTMENT_TIME_SLOTS,
  getLocalDateString,
} from '../../config/appointmentConfig'

import {
  isValidIndianMobile,
  openWhatsAppEnquiry,
} from '../../utils/whatsappEnquiry'

export default function XRay() {
  const initialSelection = getNextAppointmentSelection()

  const [selectedExaminations, setSelectedExaminations] = useState<string[]>([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState(initialSelection.date)
  const [time, setTime] = useState(initialSelection.time)
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setIsSubmitting(false)
      }
    }

    window.addEventListener('pageshow', handlePageShow)

    return () => {
      window.removeEventListener('pageshow', handlePageShow)
    }
  }, [])

  const handleExaminationToggle = (examination: string) => {
    setSelectedExaminations((current) =>
      current.includes(examination)
        ? current.filter((item) => item !== examination)
        : [...current, examination]
    )
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) return

    if (selectedExaminations.length === 0) {
      window.alert('Please select at least one X-ray examination.')
      return
    }

    if (name.trim().length < 2) {
      window.alert('Please enter your name.')
      return
    }

    if (!isValidIndianMobile(phone)) {
      window.alert('Please enter a valid Indian mobile number.')
      return
    }

    if (!date || date < getLocalDateString()) {
      window.alert('Please select a valid appointment date.')
      return
    }

    if (!time) {
      window.alert('Please select a preferred appointment time.')
      return
    }

    if (message.length > 500) {
      window.alert('Your message cannot exceed 500 characters.')
      return
    }

    const enquiryMessage = [
      'YUNOVA Diagnostics – Digital X-ray Appointment Request',
      '',
      `Patient name: ${name.trim()}`,
      `Phone number: ${phone.trim()}`,
      `Preferred date: ${formatAppointmentDate(date)}`,
      `Preferred time: ${APPOINTMENT_TIME_SLOTS.find((slot) => slot.value === time)?.label ?? time}`,
      '',
      'Selected examinations:',
      ...selectedExaminations.map((item) => `- ${item}`),
      '',
      `Additional message: ${message.trim() || 'None'}`,
      '',
      'Please contact me to confirm appointment availability.',
    ].join('\n')

    setIsSubmitting(true)
    openWhatsAppEnquiry(enquiryMessage)
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-yunova-paper">
        <XRayHero />

        <section className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-[1.5fr_0.85fr] lg:gap-10">
            <div className="space-y-10">
              <ExaminationSelector
                groups={xrayExaminationGroups}
                selectedExaminations={selectedExaminations}
                onToggle={handleExaminationToggle}
              />

              <AppointmentForm
                name={name}
                phone={phone}
                date={date}
                time={time}
                message={message}
                onNameChange={setName}
                onPhoneChange={setPhone}
                onDateChange={setDate}
                onTimeChange={setTime}
                onMessageChange={setMessage}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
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
