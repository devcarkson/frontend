import { Link } from 'react-router-dom'
import { ArrowRight, Code, Globe, Smartphone, Zap, ShoppingCart, Cloud } from 'lucide-react'
import { useServices } from '../services/queries'
import { ScrollReveal, StaggeredReveal, TextReveal, Floating } from '@/components/ui/ScrollReveal'

const serviceIcons: Record<string, typeof Code> = {
  'Software Engineering': Code,
  'Web Development': Globe,
  'Custom Web Applications': Code,
  'Mobile Development': Smartphone,
  'iOS & Android Apps': Smartphone,
  'AI Integration and Automation': Zap,
  'AI-Powered Features': Zap,
  'E-commerce Solutions': ShoppingCart,
  'E-commerce Platforms': ShoppingCart,
  'Cloud and Infrastructure': Cloud,
  'Cloud Infrastructure': Cloud,
  'Product Strategy & Design': Code,
  'Product Design Sprint': Code,
}

const processSteps = [
  { step: '01', title: 'Discover', description: 'Understand your goals, challenges, and requirements through workshops and analysis.', icon: Code },
  { step: '02', title: 'Design', description: 'Create technical architecture, user experience designs, and project roadmaps.', icon: Globe },
  { step: '03', title: 'Develop', description: 'Build your solution using modern practices, with regular reviews and feedback.', icon: Smartphone },
  { step: '04', title: 'Deliver', description: 'Deploy, test, and launch with comprehensive documentation and knowledge transfer.', icon: Cloud },
]

export function Services() {
  const { data: servicesData, isLoading: servicesLoading } = useServices({})

  const services = servicesData?.data?.results || []
  const isLoading = servicesLoading

  return (
    <>
      {/* Page Header */}
      <section className="bg-carkson-navy pt-20 pb-16 lg:pt-28 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)"/>
          </svg>
        </div>
        <Floating speed="slow">
          <div className="absolute top-20 right-10 w-72 h-72 bg-carkson-orange/10 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>
        <Floating speed="slow" className="delay-2000">
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-carkson-mint/10 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>

        <div className="container-custom relative">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="max-w-3xl">
              <TextReveal mode="chars" staggerDelay={30} delay={200} className="mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-carkson-orange text-sm font-medium border border-white/10">
                  OUR SERVICES
                </span>
              </TextReveal>

              <TextReveal mode="lines" staggerDelay={150} delay={400} className="mb-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white">
                  Technology Services for Modern Business
                </h1>
              </TextReveal>

              <ScrollReveal variant="slide-up" delay={600}>
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  We provide end-to-end technology solutions — from strategy and design to development, deployment, and ongoing support.
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[...Array(6)].map((_, i) => (
                <article key={i} className="card p-6 lg:p-8 animate-pulse">
                  <div className="w-14 h-14 rounded-xl bg-slate-200 mb-6" />
                  <div className="h-6 bg-slate-200 rounded w-3/4 mb-3" />
                  <div className="h-4 bg-slate-200 rounded w-full mb-2" />
                  <div className="h-4 bg-slate-200 rounded w-2/3" />
                </article>
              ))}
            </div>
          ) : (
            <>
              <ScrollReveal variant="slide-up" delay={100}>
                <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {services.map((service: any) => {
                    const IconComponent = serviceIcons[service.name] || Code
                    return (
                      <article
                        key={service.id}
                        className="card-interactive p-6 lg:p-8 group hover-lift hover-glow"
                      >
                        <div className="w-14 h-14 rounded-xl bg-carkson-orange/10 flex items-center justify-center mb-6 group-hover:bg-carkson-orange group-hover:text-white transition-all duration-300 hover-scale">
                          <IconComponent className="w-7 h-7 text-carkson-orange group-hover:text-white transition-colors" aria-hidden="true" />
                        </div>
                        <h3 className="text-xl font-heading font-semibold text-carkson-navy mb-3">{service.name}</h3>
                        <p className="text-body-text/80 mb-6 leading-relaxed">{service.short_description}</p>
                        <Link
                          to={`/services/${service.slug}`}
                          className="link-underline text-carkson-orange font-medium inline-flex items-center gap-1 hover-scale tap-scale"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform hover-rotate" aria-hidden="true" />
                        </Link>
                      </article>
                    )
                  })}
                  {services.length === 0 && (
                    <div className="col-span-full text-center py-12">
                      <p className="text-body-text/60">No services available at the moment.</p>
                    </div>
                  )}
                </StaggeredReveal>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal variant="scale" delay={400}>
                <div className="text-center mt-16">
                  <div className="max-w-xl mx-auto p-8 lg:p-12 card bg-carkson-navy text-white hover-lift">
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-4">
                      Need Something Custom?
                    </h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      Don't see exactly what you're looking for? We love solving unique challenges. Let's discuss your specific requirements.
                    </p>
                    <Link to="/contact" className="btn-primary inline-flex hover-lift hover-glow tap-scale">
                      Discuss Your Project
                      <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                <h2 className="section-heading text-carkson-navy">Our Delivery Process</h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={80} delay={150}>
                <p className="section-subheading text-body-text">
                  A structured approach that ensures clarity, quality, and predictable outcomes.
                </p>
              </TextReveal>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-up" delay={200}>
            <StaggeredReveal staggerDelay={120} delay={300} variant="scale" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((item) => (
                <article
                  key={item.step}
                  className="card p-6 lg:p-8 relative group hover-lift"
                >
                  <span className="text-4xl font-heading font-bold text-carkson-orange/20 absolute top-6 right-6">{item.step}</span>
                  <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-carkson-orange/10 flex items-center justify-center group-hover:bg-carkson-orange group-hover:text-white transition-all duration-300 hover-scale">
                    <item.icon className="w-7 h-7 text-carkson-orange group-hover:text-white transition-colors" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-2">{item.title}</h3>
                  <p className="text-body-text/80">{item.description}</p>
                </article>
              ))}
            </StaggeredReveal>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
