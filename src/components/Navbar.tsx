
import { useCallback, useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/yunova-logo.png'

import QuickEnquiryModal from './QuickEnquiryModal'

interface NavbarProps {
  onBookNow?: () => void
}

const navigationLinks = [
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Radiologist', id: 'doctor' },
  { label: 'Contact', id: 'contact' },
]

function Navbar({ onBookNow }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  // Highlight the homepage section currently in view.
  useEffect(() => {
    const sections = navigationLinks
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const hero = document.getElementById('home')

    const activationLine = 110

    const observer = new IntersectionObserver(
      () => {
        // Keep all navigation items inactive while Hero is visible.
        if (hero && hero.getBoundingClientRect().bottom > activationLine) {
          setActiveSection(null)
          return
        }

        // Find the section crossing the activation line.
        const currentSection = sections.find((section) => {
          const rect = section.getBoundingClientRect()

          return (
            rect.top <= activationLine &&
            rect.bottom > activationLine
          )
        })

        setActiveSection(currentSection?.id ?? null)
      },
      {
        rootMargin: '-110px 0px -80% 0px',
        threshold: 0,
      }
    )

    if (hero) observer.observe(hero)

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleBookNow = () => {
    closeMenu()

    if (onBookNow) {
      onBookNow()
      return
    }

    setIsConsultationOpen(true)
  }

  const closeConsultation = useCallback(() => {
    setIsConsultationOpen(false)
  }, [])

  const homeUrl = import.meta.env.BASE_URL

  return (
    <>
      {/* Main Navbar */}
      <header className="site-header sticky top-0 z-50">
        <nav className="navbar-container mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-5 lg:px-8">

          {/* Logo */}
          <a
            href={`${homeUrl}#home`}
            onClick={closeMenu}
            className="navbar-logo shrink-0"
          >
            <img
              src={logo}
              alt="YUNOVA Diagnostics"
              className="h-14 w-auto max-w-[150px] object-contain sm:h-16 sm:max-w-[170px]"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden min-w-0 flex-1 items-center justify-center md:flex">
            <div className="liquid-glass bg-yunova-navy flex h-11 items-center gap-2 rounded-full px-4 lg:gap-3 lg:px-6">
              {navigationLinks.map((item) => (
                <a
                  key={item.id}
                  href={`${homeUrl}#${item.id}`}
                  aria-current={
                    activeSection === item.id ? 'location' : undefined
                  }
                  className={`whitespace-nowrap rounded-full px-3 py-2 text-lg font-medium transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'bg-yunova-paper/10 text-yunova-aqua'
                      : 'text-white hover:bg-yunova-paper/10 hover:text-yunova-aqua'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Desktop Book Now */}
          <button
            type="button"
            onClick={handleBookNow}
            className="hidden h-11 shrink-0 items-center justify-center rounded-full bg-yunova-aqua px-4 text-md font-semibold text-white transition-colors duration-200 hover:bg-yunova-teal md:inline-flex"
          >
            BOOK NOW
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="mobile-menu-toggle flex h-11 w-11 shrink-0 items-center justify-center rounded-full md:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X size={26} strokeWidth={1.8} />
            ) : (
              <Menu size={26} strokeWidth={1.8} />
            )}
          </button>
        </nav>
      </header>

      {/* Full-Screen Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`mobile-navigation-overlay md:hidden ${
          isMenuOpen ? 'mobile-navigation-open' : ''
        }`}
      >
        <div className="mobile-navigation-content">

          {/* Navigation Links */}
          {navigationLinks.map((item) => (
            <a
              key={item.id}
              href={`${homeUrl}#${item.id}`}
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              aria-current={
                activeSection === item.id ? 'location' : undefined
              }
              className={
                activeSection === item.id ? 'text-yunova-aqua' : ''
              }
            >
              {item.label}
            </a>
          ))}

          {/* Mobile Book Now */}
          <button
            type="button"
            onClick={handleBookNow}
            tabIndex={isMenuOpen ? 0 : -1}
            className="mobile-book-button"
          >
            BOOK NOW
          </button>
        </div>
      </div>

      {/* Navbar Doctor Consultation Popup */}
      <QuickEnquiryModal
        isOpen={isConsultationOpen}
        enquiryType="Doctor Consultation"
        onClose={closeConsultation}
      />
    </>
  )
}

export default Navbar
