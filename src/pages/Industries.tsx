import { Link } from 'react-router-dom'
import { ArrowRight, Building2, HeartPulse, ShoppingBag, GraduationCap, Factory, Shield, Globe, Code, Zap } from 'lucide-react'
import { useIndustries, useFeaturedIndustries } from '../services/queries'
import { ScrollReveal, StaggeredReveal, TextReveal, Floating } from '@/components/ui/ScrollReveal'

const expertiseBenefits = [
  {
    icon: Zap,
    title: 'Faster Time-to-Value',
    description: 'Pre-built industry components and patterns mean we start ahead, not from zero.',
  },
  {
    icon: Shield,
    title: 'Regulatory Compliance',
    description: 'Built-in understanding of HIPAA, PCI-DSS, GDPR, FERPA, SOX and industry standards.',
  },
  {
    icon: Globe,
    title: 'Ecosystem Integration',
    description: 'Experience with industry-specific platforms, APIs, and third-party systems.',
  },
]

// Icon mapping for industries
const industryIcons: Record<string, typeof Building2> = {
  'Healthcare & Life Sciences': HeartPulse,
  'E-commerce & Retail': ShoppingBag,
  'Education & EdTech': GraduationCap,
  'Manufacturing & Industrial': Factory,
  'Financial Services': Shield,
  'Professional Services': Building2,
  'Technology & SaaS': Code,
}

const industryColors: Record<string, string> = {
  'Healthcare & Life Sciences': 'bg-emerald-500',
  'E-commerce & Retail': 'bg-blue-500',
  'Education & EdTech': 'bg-purple-500',
  'Manufacturing & Industrial': 'bg-orange-500',
  'Financial Services': 'bg-green-600',
  'Professional Services': 'bg-indigo-500',
  'Technology & SaaS': 'bg-violet-500',
}

export function Industries() {
  const { data: industriesData, isLoading: industriesLoading } = useIndustries()
  const { data: featuredIndustriesData, isLoading: featuredIndustriesLoading } = useFeaturedIndustries()

  const industries = industriesData?.data?.results || []
  const featuredIndustries = featuredIndustriesData?.data?.results || []

  const isLoading = industriesLoading || featuredIndustriesLoading
  const displayIndustries = featuredIndustries.length > 0 ? featuredIndustries : industries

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
                  INDUSTRIES WE SERVE
                </span>
              </TextReveal>

              <TextReveal mode="lines" staggerDelay={150} delay={400} className="mb-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white">
                  Industry-Focused Digital Solutions
                </h1>
              </TextReveal>

              <ScrollReveal variant="slide-up" delay={600}>
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  We understand the unique challenges, regulations, and opportunities in each sector. Our industry expertise means faster delivery, better compliance, and solutions that truly fit your business context.
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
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
                <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {displayIndustries.map((industry: any) => {
                    const IconComponent = industryIcons[industry.name] || Globe
                    const colorClass = industryColors[industry.name] || 'bg-carkson-orange'
                    const colorHover = colorClass.replace('500', '600').replace('600', '700')
                    return (
                      <article
                        key={industry.id}
                        className="card p-6 lg:p-8 group hover-lift hover-glow"
                      >
                        <Link to={`/industries/${industry.slug}`} className="block h-full">
                          <div className={`w-14 h-14 rounded-xl ${colorClass}/10 flex items-center justify-center mb-6 group-hover:bg-opacity-20 transition-all duration-300 hover-scale`}>
                            <IconComponent className={`w-7 h-7 ${colorHover} group-hover:scale-110 transition-transform`} aria-hidden="true" />
                          </div>
                          <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-3 group-hover:text-carkson-orange transition-colors">{industry.name}</h3>
                          <p className="text-body-text/80 text-sm mb-6 line-clamp-2">{industry.description}</p>
                          <span className="inline-flex items-center gap-1 text-sm font-medium text-carkson-orange hover:text-carkson-orange-hover transition-colors link-underline hover-scale tap-scale">
                            Explore Solutions
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform hover-rotate" aria-hidden="true" />
                          </span>
                        </Link>
                      </article>
                    )
                  })}
                  {displayIndustries.length === 0 && (
                    <div className="col-span-full text-center py-12">
                      <p className="text-body-text/60">No industries available at the moment.</p>
                    </div>
                  )}
                </StaggeredReveal>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal variant="fade" delay={400}>
                <div className="text-center mt-16">
                  <Link to="/contact" className="btn-outline inline-flex hover-lift hover-glow tap-scale">
                    Discuss Your Industry Needs
                    <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>
            </>
          )}
        </div>
      </section>

      {/* Industry Expertise */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                <h2 className="section-heading text-carkson-navy">Why Industry Expertise Matters</h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={80} delay={150}>
                <p className="section-subheading text-body-text">
                  Generic solutions often miss critical requirements. Our sector knowledge accelerates delivery and reduces risk.
                </p>
              </TextReveal>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-up" delay={200}>
            <StaggeredReveal staggerDelay={120} delay={300} variant="scale" className="grid md:grid-cols-3 gap-6">
              {expertiseBenefits.map((item) => (
                <article key={item.title} className="card p-6 lg:p-8 text-center group hover-lift">
                  <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-carkson-orange/10 flex items-center justify-center group-hover:bg-carkson-orange group-hover:text-white transition-all duration-300 hover-scale">
                    <item.icon className="w-7 h-7 text-carkson-orange group-hover:text-white transition-colors" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-3">{item.title}</h3>
                  <p className="text-body-text/80">{item.description}</p>
                </article>
              ))}
            </StaggeredReveal>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section bg-carkson-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-carkson-orange/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-carkson-mint/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" aria-hidden="true" />
        <Floating speed="slow">
          <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-carkson-orange/5 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>
        <Floating speed="normal" className="delay-1000">
          <div className="absolute bottom-1/4 right-1/4 w-36 h-36 bg-carkson-mint/5 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>

        <div className="container-custom relative">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="max-w-3xl mx-auto text-center">
              <TextReveal mode="lines" staggerDelay={100} className="mb-6">
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6 leading-tight">
                  Don't See Your Industry Listed?
                </h2>
              </TextReveal>
              <ScrollReveal variant="fade" delay={300}>
                <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                  We've worked with clients across many sectors not shown here. The core principles of good software — security, scalability, usability — apply everywhere.
                </p>
              </ScrollReveal>
              <Link to="/contact" className="btn-primary inline-flex text-lg px-8 py-4 hover-lift hover-glow tap-scale">
                Tell Us About Your Sector
                <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
