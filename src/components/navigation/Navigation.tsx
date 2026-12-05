import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Our Work', href: '/work' },
  { name: 'Products', href: '/products' },
  { name: 'Industries', href: '/industries' },
  { name: 'Insights', href: '/insights' },
  { name: 'Contact', href: '/contact' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-card border-b border-slate-100'
          : ''
      }`}
      role="banner"
    >
      <nav className="container-custom" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:ring-offset-2 rounded-lg px-3"
            aria-label="CarksonTech Home"
          >
            <img
              src="/assets/logo/logo-horizontal.png"
              alt=""
              className="h-24 lg:h-35 w-auto"
              aria-hidden="true"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-carkson-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:ring-offset-2 rounded-md whitespace-nowrap ${
                  location.pathname === item.href
                    ? 'text-carkson-orange'
                    : 'text-carkson-navy/80'
                }`}
                aria-current={location.pathname === item.href ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}

            {/* CTA Button */}
            <Link
              to="/contact"
              className="btn-primary text-sm px-5 py-2.5 ml-2 whitespace-nowrap"
            >
              Start a Project
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-carkson-navy hover:bg-carkson-soft-gray focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="pt-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-3 py-2.5 text-base font-medium rounded-lg transition-colors ${
                  location.pathname === item.href
                    ? 'bg-carkson-orange/10 text-carkson-orange'
                    : 'text-carkson-navy/80 hover:bg-carkson-soft-gray hover:text-carkson-navy'
                }`}
                aria-current={location.pathname === item.href ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-slate-200">
              <Link
                to="/contact"
                className="btn-primary w-full justify-center text-sm py-2.5"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
