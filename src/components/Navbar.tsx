
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Menu, X } from 'lucide-react'
import logo from '../assets/yunova-logo.png'

interface NavbarProps {
  onBookNow?: () => void
}

const navigationLinks = [
  { label: 'Services', path: '/#services' },
  { label: 'About', path: '/#about' },
  { label: 'Radiologist', path: '/#doctor' },
  { label: 'Contact', path: '/#contact' },
]

function Navbar({ onBookNow }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleBookNow = () => {
    closeMenu()
    onBookNow?.()
  }

  return (
    <>
      {/* Main Navbar */}
      <header className="site-header sticky top-0 z-50">
        <nav className="navbar-container mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-5 lg:px-8">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="navbar-logo shrink-0"
          >
            <img
              src={logo}
              alt="YUNOVA Diagnostics"
              className="h-auto w-[136px] sm:w-40"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden min-w-0 flex-1 items-center justify-center md:flex">
            <div className="liquid-glass bg-yunova-navy flex h-11 items-center gap-2 rounded-full px-4 lg:gap-3 lg:px-6">
              {navigationLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className="whitespace-nowrap text-sm font-medium rounded-full px-3 py-2 text-white transition-colors duration-200 hover:text-yunova-aqua hover:bg-yunova-paper/10"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Book Now */}
          <button
            type="button"
            onClick={handleBookNow}
            className="hidden h-11 shrink-0 items-center justify-center rounded-full bg-yunova-aqua px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-yunova-teal md:inline-flex"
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
            <Link
              key={item.label}
              to={item.path}
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              {item.label}
            </Link>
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
    </>
  )
}

export default Navbar
