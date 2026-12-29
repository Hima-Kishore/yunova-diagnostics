
export const APPOINTMENT_START_HOUR = 10
export const APPOINTMENT_END_HOUR = 22

export const APPOINTMENT_TIME_SLOTS = Array.from(
  { length: APPOINTMENT_END_HOUR - APPOINTMENT_START_HOUR },
  (_, index) => {
    const hour = APPOINTMENT_START_HOUR + index

    return {
      value: `${String(hour).padStart(2, '0')}:00`,
      label: new Date(2000, 0, 1, hour).toLocaleTimeString('en-IN', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }),
    }
  }
)

export function getLocalDateString(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function getNextAppointmentSelection(now = new Date()) {
  const currentMinutes =
    now.getHours() * 60 +
    now.getMinutes() +
    now.getSeconds() / 60

  const nextSlot = APPOINTMENT_TIME_SLOTS.find((slot) => {
    const [hour, minute] = slot.value.split(':').map(Number)
    return hour * 60 + minute >= currentMinutes
  })

  if (nextSlot) {
    return {
      date: getLocalDateString(now),
      time: nextSlot.value,
    }
  }

  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1
  )

  return {
    date: getLocalDateString(tomorrow),
    time: APPOINTMENT_TIME_SLOTS[0].value,
  }
}

export function formatAppointmentDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number)

  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
