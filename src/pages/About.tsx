import { Link } from 'react-router-dom'
import { ArrowRight, Target, Eye, Heart, Award, TrendingUp, Users, Lightbulb, Shield, Code, Quote } from 'lucide-react'
import { useCompanyInfo, useValues, useTeam, useFeaturedTestimonials } from '../services/queries'
import { ScrollReveal, StaggeredReveal, TextReveal, Floating } from '@/components/ui/ScrollReveal'

const approach = [
  {
    title: 'Understand First',
    description: 'We invest time in understanding your business, challenges, and goals before proposing any solution.',
    icon: Target,
  },
  {
    title: 'Design with Purpose',
    description: 'Every feature and design decision serves a clear purpose aligned with your objectives.',
    icon: Eye,
  },
  {
    title: 'Build for Scale',
    description: 'We architect solutions that can grow with your business and adapt to changing needs.',
    icon: Code,
  },
  {
    title: 'Deliver Quality',
    description: 'Rigorous testing, code reviews, and quality assurance ensure reliable, maintainable deliverables.',
    icon: Shield,
  },
]

export function About() {
  const { data: companyInfo } = useCompanyInfo()
  const { data: valuesData } = useValues()
  const { data: teamData } = useTeam({ is_active: true, is_featured: true })
  const { data: testimonialsData } = useFeaturedTestimonials()

  const values = valuesData?.data?.results || []
  const team = teamData?.data?.results || []
  const testimonials = testimonialsData?.data?.results || []
  const company = companyInfo?.data

  // Dynamic values from API or fallback to static
  const displayValues = values.length > 0 ? values : [
    { title: 'Innovation', description: 'We continuously explore new technologies and approaches to deliver better solutions.', icon: Lightbulb },
    { title: 'Integrity', description: 'We operate with honesty, transparency, and ethical practices in all our engagements.', icon: Shield },
    { title: 'Quality', description: 'We maintain high standards in code quality, user experience, and project delivery.', icon: Award },
    { title: 'Reliability', description: 'We build dependable solutions and honor our commitments to clients and partners.', icon: Users },
    { title: 'Continuous Improvement', description: 'We learn from every project and constantly refine our processes and skills.', icon: TrendingUp },
    { title: 'Customer-Focused Thinking', description: 'We prioritize understanding and solving our clients\' real problems.', icon: Heart },
  ]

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
        <Floating speed="slow" className="animation-delay-2000">
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-carkson-mint/10 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>

        <div className="container-custom relative">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="max-w-3xl">
              <TextReveal mode="chars" staggerDelay={30} delay={200} className="mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-carkson-orange text-sm font-medium border border-white/10">
                  ABOUT CARKSONTECH
                </span>
              </TextReveal>

              <TextReveal mode="lines" staggerDelay={150} delay={400} className="mb-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white">
                  {company?.tagline || 'Building Practical Technology Solutions'}
                </h1>
              </TextReveal>

              <ScrollReveal variant="slide-up" delay={600}>
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  {company?.description || 'We help businesses, organisations and individuals solve problems and embrace digital opportunities through custom software, web applications, and technology consulting.'}
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div>
                <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                  <h2 className="section-heading text-carkson-navy">Our Mission</h2>
                </TextReveal>
                <div className="space-y-4 text-body-text leading-relaxed">
                  <TextReveal mode="lines" staggerDelay={80} delay={100}>
                    <p className="text-lg text-carkson-navy font-medium">
                      {company?.mission || '"To build practical, reliable technology solutions that help businesses and individuals solve problems, improve operations and embrace digital opportunities."'}
                    </p>
                    <p>
                      Every project we undertake is guided by this mission. We don't just write code — we create tools that make a real difference in how our clients work, serve their customers, and grow their organisations.
                    </p>
                  </TextReveal>
                </div>
              </div>
              <div>
                <TextReveal mode="lines" staggerDelay={100} delay={200} className="mb-4">
                  <h2 className="section-heading text-carkson-navy">Our Vision</h2>
                </TextReveal>
                <div className="space-y-4 text-body-text leading-relaxed">
                  <TextReveal mode="lines" staggerDelay={80} delay={300}>
                    <p className="text-lg text-carkson-navy font-medium">
                      {company?.vision || '"To become a recognised technology company creating impactful digital products and solutions for businesses and communities around the world."'}
                    </p>
                    <p>
                      We aspire to be known for the positive impact of our work — not just the technical quality, but the tangible results our clients achieve. From local businesses to international organisations, we want our technology to enable progress.
                    </p>
                  </TextReveal>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Company Stats */}
          {company && (
            <ScrollReveal variant="scale" delay={400}>
              <StaggeredReveal staggerDelay={100} delay={0} variant="scale" className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
                <div className="text-center p-6 card hover-lift">
                  <div className="text-3xl sm:text-4xl font-bold text-carkson-orange mb-2">{company.founded_year || '2020'}</div>
                  <div className="text-body-text/80">Founded</div>
                </div>
                <div className="text-center p-6 card hover-lift">
                  <div className="text-3xl sm:text-4xl font-bold text-carkson-mint mb-2">{company.projects_completed || '50+'}</div>
                  <div className="text-body-text/80">Projects Completed</div>
                </div>
                <div className="text-center p-6 card hover-lift">
                  <div className="text-3xl sm:text-4xl font-bold text-carkson-navy mb-2">{company.employees_count || '25+'}</div>
                  <div className="text-body-text/80">Team Members</div>
                </div>
                <div className="text-center p-6 card hover-lift">
                  <div className="text-3xl sm:text-4xl font-bold text-carkson-orange mb-2">{company.client_satisfaction || '98%'}</div>
                  <div className="text-body-text/80">Client Satisfaction</div>
                </div>
              </StaggeredReveal>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Core Values */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                <h2 className="section-heading text-carkson-navy">Our Core Values</h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={80} delay={150}>
                <p className="section-subheading text-body-text">
                  These principles guide every decision we make and every project we deliver.
                </p>
              </TextReveal>
            </div>
          </ScrollReveal>

          <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayValues.map((value: any) => (
              <article
                key={value.title || value.id}
                className="card p-6 lg:p-8 group hover-lift"
              >
                <div className="w-12 h-12 rounded-xl bg-carkson-orange/10 flex items-center justify-center mb-5 group-hover:bg-carkson-orange group-hover:text-white transition-all duration-300 hover-scale">
                  {value.icon ? (
                    <value.icon className="w-6 h-6 text-carkson-orange group-hover:text-white transition-colors" aria-hidden="true" />
                  ) : (
                    <Lightbulb className="w-6 h-6 text-carkson-orange group-hover:text-white transition-colors" aria-hidden="true" />
                  )}
                </div>
                <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-3">{value.title || value.name}</h3>
                <p className="text-body-text/80">{value.description}</p>
              </article>
            ))}
          </StaggeredReveal>
        </div>
      </section>

      {/* Our Team */}
      {team.length > 0 && (
        <section className="section bg-white">
          <div className="container-custom">
            <ScrollReveal variant="slide-up" delay={100}>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                  <h2 className="section-heading text-carkson-navy">Our Team</h2>
                </TextReveal>
                <TextReveal mode="lines" staggerDelay={80} delay={150}>
                  <p className="section-subheading text-body-text">
                    Meet the people behind the code — experienced professionals passionate about technology.
                  </p>
                </TextReveal>
              </div>
            </ScrollReveal>

            <StaggeredReveal staggerDelay={100} delay={200} variant="scale" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.slice(0, 8).map((member: any) => (
                <article
                  key={member.id}
                  className="card p-6 text-center group hover-lift"
                >
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    {member.image_url ? (
                      <img
                        src={member.image_url}
                        alt={member.name}
                        className="w-full h-full rounded-full object-cover ring-4 ring-white shadow-lg hover-scale"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-carkson-orange/10 flex items-center justify-center ring-4 ring-white shadow-lg hover-scale">
                        <span className="text-2xl font-bold text-carkson-orange">
                          {member.name?.charAt(0) || 'T'}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-1">{member.name}</h3>
                  <p className="text-sm text-carkson-orange font-medium mb-2">{member.role}</p>
                  <p className="text-body-text/80 text-sm line-clamp-2">{member.bio}</p>
                  <div className="flex justify-center gap-3 mt-4">
                    {member.linkedin_url && (
                      <a
                        href={member.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-carkson-navy hover:text-white transition-colors hover-scale tap-scale"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                      </a>
                    )}
                    {member.github_url && (
                      <a
                        href={member.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-carkson-navy hover:text-white transition-colors hover-scale tap-scale"
                        aria-label={`${member.name} on GitHub`}
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      </a>
                    )}
                    {member.twitter_url && (
                      <a
                        href={member.twitter_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-carkson-navy hover:text-white transition-colors hover-scale tap-scale"
                        aria-label={`${member.name} on Twitter`}
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </StaggeredReveal>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section bg-soft-gray">
          <div className="container-custom">
            <ScrollReveal variant="slide-up" delay={100}>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                  <h2 className="section-heading text-carkson-navy">What Our Clients Say</h2>
                </TextReveal>
                <TextReveal mode="lines" staggerDelay={80} delay={150}>
                  <p className="section-subheading text-body-text">
                    Real feedback from the organisations we've had the privilege to work with.
                  </p>
                </TextReveal>
              </div>
            </ScrollReveal>

            <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial: any) => (
                <article
                  key={testimonial.id}
                  className="card p-6 lg:p-8 group hover-lift"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < testimonial.rating ? 'text-amber-400' : 'text-slate-300'}`}
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-carkson-orange/30 mb-4" aria-hidden="true" />
                  <p className="text-body-text/80 mb-6 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center gap-4">
                    {testimonial.image_url ? (
                      <img
                        src={testimonial.image_url}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-carkson-orange/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-carkson-orange">
                          {testimonial.name?.charAt(0) || 'C'}
                        </span>
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-carkson-navy">{testimonial.name}</p>
                      <p className="text-sm text-body-text/60">{testimonial.role}{testimonial.company && `, ${testimonial.company}`}</p>
                    </div>
                  </div>
                </article>
              ))}
            </StaggeredReveal>
          </div>
        </section>
      )}

      {/* Our Approach */}
      <section className="section bg-white">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                <h2 className="section-heading text-carkson-navy">How We Work</h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={80} delay={150}>
                <p className="section-subheading text-body-text">
                  Our approach combines technical expertise with practical thinking to deliver results that matter.
                </p>
              </TextReveal>
            </div>
          </ScrollReveal>

          <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid md:grid-cols-2 gap-8">
            {approach.map((step) => (
              <article
                key={step.title}
                className="flex gap-6 p-6 lg:p-8 card group hover-lift"
              >
                <div className="w-14 h-14 flex-shrink-0 rounded-xl bg-carkson-mint/10 flex items-center justify-center group-hover:bg-carkson-mint group-hover:text-white transition-all duration-300 hover-scale">
                  <step.icon className="w-7 h-7 text-carkson-mint group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-carkson-navy mb-2">{step.title}</h3>
                  <p className="text-body-text/80 leading-relaxed">{step.description}</p>
                </div>
              </article>
            ))}
          </StaggeredReveal>
        </div>
      </section>

      {/* Commitment to Quality */}
      <section className="section bg-carkson-navy relative overflow-hidden">
        <Floating speed="slow">
          <div className="absolute top-0 right-0 w-96 h-96 bg-carkson-orange/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        </Floating>
        <Floating speed="slow" className="animation-delay-3000">
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-carkson-mint/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" aria-hidden="true" />
        </Floating>

        <div className="container-custom relative">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="max-w-3xl mx-auto text-center">
              <TextReveal mode="lines" staggerDelay={120} className="mb-6">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
                  Committed to Quality in Every Detail
                </h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={100} delay={200} className="mb-10">
                <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                  From clean, maintainable code to intuitive user experiences and reliable deployments — we hold ourselves to high standards because our clients deserve nothing less.
                </p>
              </TextReveal>
              <ScrollReveal variant="fade" delay={500}>
                <Link to="/contact" className="btn-primary inline-flex text-lg px-8 py-4 hover-lift hover-glow tap-scale">
                  Start a Project
                  <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                </Link>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
