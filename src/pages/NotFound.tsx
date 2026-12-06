import { Link } from 'react-router-dom'
import { Home, Search, ArrowLeft, RotateCcw, Mail, MessageSquare, ExternalLink } from 'lucide-react'
import { StaggeredReveal } from '@/components/ui/ScrollReveal'

export function NotFound() {
  const suggestions = [
    { href: '/', label: 'Home', icon: Home, description: 'Back to our homepage' },
    { href: '/services', label: 'Services', icon: Search, description: 'Explore what we do' },
    { href: '/work', label: 'Our Work', icon: ExternalLink, description: 'See our case studies' },
    { href: '/insights', label: 'Insights', icon: RotateCcw, description: 'Read our latest articles' },
    { href: '/contact', label: 'Contact Us', icon: Mail, description: 'Get in touch directly' },
  ]

  return (
    <>
      {/* 404 Page */}
      <section className="min-h-[70vh] flex items-center justify-center bg-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-3">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#0B1D3A" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-carkson-orange/10 rounded-full blur-3xl animate-pulse-slow" aria-hidden="true" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-carkson-mint/10 rounded-full blur-3xl animate-pulse-slow delay-2000" aria-hidden="true" />

        <div className="container-custom relative text-center animate-slide-up">
          {/* Error Code */}
          <div className="mb-8">
            <span className="text-9xl sm:text-[12xl] lg:text-[14xl] font-heading font-bold text-carkson-navy/10 leading-none tracking-tighter">
              404
            </span>
          </div>

          {/* Main Message */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-carkson-navy mb-4">
            Page Not Found
          </h1>
          <p className="text-lg sm:text-xl text-body-text/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved, removed, or the URL might be incorrect.
          </p>

          {/* Search / Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 max-w-md mx-auto">
            <Link
              to="/"
              className="btn-primary w-full sm:w-auto"
            >
              <Home className="w-5 h-5 mr-2" aria-hidden="true" />
              Go Home
            </Link>
            <Link
              to="/contact"
              className="btn-secondary w-full sm:w-auto"
            >
              <MessageSquare className="w-5 h-5 mr-2" aria-hidden="true" />
              Contact Us
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="max-w-3xl mx-auto">
            <p className="text-body-text/60 mb-6">Or explore these popular sections:</p>
            <StaggeredReveal staggerDelay={50} delay={200} variant="slide-up" className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
              {suggestions.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="card-interactive p-4 md:p-5 text-left group"
                >
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-carkson-orange/10 flex items-center justify-center flex-shrink-0 group-hover:bg-carkson-orange group-hover:text-white transition-colors">
                      <item.icon className="w-5 h-5 md:w-6 md:h-6 text-carkson-orange group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-carkson-navy group-hover:text-carkson-orange transition-colors">{item.label}</h3>
                      <p className="text-sm text-body-text/60 mt-0.5">{item.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </StaggeredReveal>
          </div>

          {/* Report Link */}
          <div className="mt-12 pt-8 border-t border-slate-100">
            <p className="text-body-text/60">
              Think this is a mistake?{' '}
              <a
                href="mailto:hello@carksontech.com?subject=Broken%20Link%20Report&body=I%20found%20a%20broken%20link%20on%20your%20site:%20"
                className="text-carkson-orange hover:text-carkson-orange-hover font-medium link-underline flex items-center justify-center gap-1 sm:inline-flex"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Let us know
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-4">
              Looking for Something Specific?
            </h2>
            <p className="text-body-text/80 mb-8 leading-relaxed">
              Can&apos;t find what you need? Our team is here to help. Whether you have a project in mind or just want to ask a question, we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="btn-primary"
              >
                Start a Conversation
                <ArrowLeft className="w-5 h-5 -rotate-90" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/2348138824521?text=Hi%20CarksonTech%2C%20I%20couldn%27t%20find%20what%20I%20was%20looking%20for%20on%20your%20website.%20Could%20you%20help%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
