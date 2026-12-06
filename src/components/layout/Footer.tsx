import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, Youtube } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'Home', href: '/' },
      { name: 'About Us', href: '/about' },
      { name: 'Services', href: '/services' },
      { name: 'Our Work', href: '/work' },
      { name: 'Products', href: '/products' },
      { name: 'Industries', href: '/industries' },
      { name: 'Insights', href: '/insights' },
      { name: 'Contact', href: '/contact' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Terms & Conditions', href: '/terms' },
    ],
    social: [
      { name: 'LinkedIn', href: 'https://linkedin.com/company/carksontech', icon: Linkedin, external: true },
      { name: 'Facebook', href: 'https://facebook.com/carksontech', icon: Facebook, external: true },
      { name: 'Instagram', href: 'https://instagram.com/carksontech', icon: Instagram, external: true },
      { name: 'YouTube', href: 'https://youtube.com/@carksontech', icon: Youtube, external: true },
    ],
  }

  const whatsappNumber = '+2348138824521'

  return (
    <footer className="bg-carkson-navy text-white" role="contentinfo">
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-block" aria-label="CarksonTech Home">
              <img
                src="/assets/logo/logo-horizontal-dark.webp"
                alt=""
                className="h-10 w-auto"
                aria-hidden="true"
              />
            </Link>

            <p className="text-slate-300 text-base leading-relaxed max-w-xs">
              Building practical digital solutions for businesses and organisations.
              Technology. Innovation. Possibilities.
            </p>

            {/* WhatsApp in footer */}
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=Hello%20CarksonTech,%20I%20would%20like%20to%20discuss%20a%20technology%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors"
                style={{ color: '#94A3B8' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#25D366' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#94A3B8' }}
                aria-label="Chat with us on WhatsApp"
              >
                <FaWhatsapp className="w-5 h-5" style={{ color: '#25D366' }} />
                <span className="text-sm">Chat on WhatsApp</span>
              </a>
            )}

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-2">
              {footerLinks.social.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-800/50 text-slate-400 hover:bg-carkson-orange hover:text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <nav aria-label="Company links">
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-carkson-orange transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal Links */}
          <nav aria-label="Legal links">
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-carkson-orange transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <address className="not-italic col-span-2 lg:col-span-1" aria-label="Contact information">
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-slate-300 text-sm" role="list">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 text-carkson-orange" aria-hidden="true" />
                <span className="whitespace-nowrap">hello@carksontech.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-carkson-orange" aria-hidden="true" />
                <span>+234 813 882 4521</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-carkson-orange" aria-hidden="true" />
                <span>Nigeria &amp; International</span>
              </li>
            </ul>
          </address>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} CarksonTech. All rights reserved.
            </p>
            <p className="text-slate-500 text-sm">
              Built with care for a digital world.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
