import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Check, ArrowRight } from 'lucide-react'
import { useService } from '../services/queries'
import { StaggeredReveal } from '@/components/ui/ScrollReveal'
import type { ServiceDetail } from '../services/types'

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()

  const { data: serviceData, isLoading, isError } = useService(slug || '')
  const service = serviceData?.data as ServiceDetail | undefined

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white animate-pulse">
        {/* Header Skeleton */}
        <section className="bg-carkson-navy pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="h-8 bg-white/20 rounded w-32 mb-6" />
              <div className="h-12 bg-white/20 rounded w-full mb-4" />
              <div className="h-10 bg-white/20 rounded w-3/4 mb-4" />
              <div className="h-8 bg-white/20 rounded w-1/2" />
            </div>
          </div>
        </section>
        {/* Content Skeleton */}
        <section className="section bg-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <div className="h-16 bg-slate-200 rounded-xl w-16 mb-6" />
                <div className="h-8 bg-slate-200 rounded w-48 mb-6" />
                <div className="space-y-4">
                  <div className="h-6 bg-slate-200 rounded w-full" />
                  <div className="h-6 bg-slate-200 rounded w-5/6" />
                  <div className="h-6 bg-slate-200 rounded w-3/4" />
                </div>
              </div>
              <div>
                <div className="h-8 bg-slate-200 rounded w-48 mb-6" />
                <div className="space-y-3">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="h-14 bg-slate-200 rounded-card" />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-16">
              <div className="h-8 bg-slate-200 rounded w-64 mx-auto mb-6" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-32 bg-slate-200 rounded-card" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  if (isError || !service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-soft-gray">
        <div className="text-center p-8">
          <h1 className="text-3xl font-heading font-bold text-carkson-navy mb-4">Service Not Found</h1>
          <p className="text-body-text mb-6">The service you're looking for doesn't exist.</p>
          <Link to="/services" className="btn-primary">Back to Services</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-carkson-navy pt-20 pb-16 lg:pt-28 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        <div className="container-custom relative">
          <div className="max-w-3xl animate-slide-up">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-carkson-orange transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Back to Services
            </Link>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-carkson-orange text-sm font-medium mb-6 border border-white/10">
              SERVICE
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white mb-6">
              {service.name}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              {service.short_description}
            </p>
          </div>
        </div>
      </section>

      {/* Service Description */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="animate-slide-up">
              <div className="w-16 h-16 rounded-xl bg-carkson-orange/10 flex items-center justify-center mb-6">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: service.color + '20' }}
                >
                  <span className="text-2xl" style={{ color: service.color }}>{service.icon}</span>
                </div>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">What We Do</h2>
              <div className="space-y-4 text-body-text leading-relaxed">
                <p>{service.full_description}</p>
                <p>
                  Our team works collaboratively with you throughout the project lifecycle — from initial discovery and architecture through development, testing, and deployment. We believe in transparent communication, regular demos, and delivering working software incrementally.
                </p>
              </div>
            </div>

            <div className="animate-slide-up delay-100">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">Key Capabilities</h2>
              <ul className="space-y-3" role="list">
                {service.capabilities_list?.map((capability, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 rounded-card bg-soft-gray">
                    <Check className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-body-text">{capability.name}: {capability.description}</span>
                  </li>
                ))}
                {(!service.capabilities_list || service.capabilities_list.length === 0) && service.capabilities?.split('\n').filter(Boolean).map((capability, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 rounded-card bg-soft-gray">
                    <Check className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-body-text">{capability.trim()}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Features */}
          <div className="mt-16 animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6 text-center">Why Choose CarksonTech for {service.name}?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features_list?.map((feature, index) => (
                <article key={index} className="card p-6 text-center group">
                  <Check className="w-10 h-10 mx-auto mb-4 text-carkson-mint group-hover:scale-110 transition-transform" aria-hidden="true" />
                  <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-2">{feature.title}</h3>
                  <p className="text-body-text/80 text-sm">{feature.description}</p>
                </article>
              ))}
              {(!service.features_list || service.features_list.length === 0) && service.features?.split('\n').filter(Boolean).map((feature, index) => (
                <article key={index} className="card p-6 text-center group">
                  <Check className="w-10 h-10 mx-auto mb-4 text-carkson-mint group-hover:scale-110 transition-transform" aria-hidden="true" />
                  <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-2">{feature.trim()}</h3>
                </article>
              ))}
            </div>
          </div>

          {/* Process Steps */}
          {service.process_steps && service.process_steps.length > 0 && (
            <div className="mt-16 animate-fade-in">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6 text-center">Our Process</h2>
              <StaggeredReveal staggerDelay={100} delay={200} variant="slide-up" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {service.process_steps.map((step) => (
                  <article key={step.step_number} className="card p-6 text-center group">
                    <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-carkson-orange/10 flex items-center justify-center group-hover:bg-carkson-orange group-hover:text-white transition-all duration-300 hover-scale">
                      <span className="text-2xl font-bold text-carkson-orange group-hover:text-white transition-colors">{step.step_number}</span>
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-3">{step.title}</h3>
                    <p className="text-body-text/80">{step.description}</p>
                  </article>
                ))}
              </StaggeredReveal>
            </div>
          )}

          {/* FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="mt-16 animate-fade-in">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6 text-center">Frequently Asked Questions</h2>
              <div className="max-w-3xl mx-auto space-y-4">
                {service.faqs.map((faq, index) => (
                  <details key={index} className="card p-6 group">
                    <summary className="flex items-center gap-3 cursor-pointer list-none font-medium text-carkson-navy group-hover:text-carkson-orange transition-colors">
                      <span>{faq.question}</span>
                      <svg className="w-5 h-5 text-slate-400 ml-auto transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="mt-4 text-body-text/80 leading-relaxed">{faq.answer}</div>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-carkson-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-carkson-orange/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-carkson-mint/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" aria-hidden="true" />

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6 leading-tight">
              Ready to Start Your {service.name} Project?
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's discuss your requirements and explore how we can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                Discuss Your Project
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link to="/work" className="btn bg-transparent border-2 border-white/20 text-white hover:bg-white/10 focus-visible:ring-white text-lg px-8 py-4">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
