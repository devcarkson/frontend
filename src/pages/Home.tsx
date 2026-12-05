import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Code, Globe, Smartphone, Zap, ShoppingCart, Cloud, BarChart2, Users, Lightbulb, Shield, Rocket, ShoppingBag, Sparkles, Code2 } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useFeaturedServices, useFeaturedProjects, useFeaturedIndustries } from '../services/queries'
import { ScrollReveal, StaggeredReveal, TextReveal, Floating } from '@/components/ui/ScrollReveal'
import { HeroSolutionsVisual } from '@/components/HeroSolutionsVisual'

// Icon mapping for services
const serviceIcons: Record<string, typeof Code> = {
  'Software Engineering': Code,
  'Web Development': Globe,
  'Custom Web Applications': Code2,
  'Mobile Development': Smartphone,
  'iOS & Android Apps': Smartphone,
  'AI Integration and Automation': Zap,
  'AI-Powered Features': Sparkles,
  'E-commerce Solutions': ShoppingCart,
  'E-commerce Platforms': ShoppingBag,
  'Cloud and Infrastructure': Cloud,
  'Cloud Infrastructure': Cloud,
  'Product Strategy & Design': Code,
  'Product Design Sprint': Code,
}

const whyChooseUs = [
  { title: 'Problem-solving approach', description: 'We focus on understanding the problem before recommending a solution.', icon: Lightbulb },
  { title: 'Purpose-built solutions', description: 'We develop technology around real business requirements.', icon: Code },
  { title: 'Modern technologies', description: 'We use appropriate, modern tools and development practices.', icon: Rocket },
  { title: 'Quality and reliability', description: 'We prioritise maintainability, usability and dependable implementation.', icon: Shield },
  { title: 'Growth-minded delivery', description: 'We build with future improvements and business growth in mind.', icon: BarChart2 },
]

const industryIcons: Record<string, typeof Users> = {
  'Healthcare & Pharmaceuticals': Users,
  'Retail & E-commerce': ShoppingCart,
  'Education & Training': Lightbulb,
  'Professional Services': Code,
  'Hospitality & Reservations': Globe,
  'Small & Growing Businesses': Rocket,
}

export function Home() {
  const { data: servicesData, isLoading: servicesLoading } = useFeaturedServices()
  const { data: projectsData, isLoading: projectsLoading } = useFeaturedProjects()
  const { data: industriesData, isLoading: industriesLoading } = useFeaturedIndustries()

  const services = servicesData?.data?.results || []
  const projects = projectsData?.data?.results || []
  const industries = industriesData?.data?.results || []

  const isLoading = servicesLoading || projectsLoading || industriesLoading

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] lg:min-h-[100vh] flex items-center bg-carkson-navy overflow-hidden">
        {/* Full-screen background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="https://cdn.recent.design/items/rlgsqpq/website/recording/720.mp4" type="video/mp4" />
        </video>

        {/* Dark navy overlay for text readability */}
        <div className="absolute inset-0 bg-carkson-navy/60" aria-hidden="true" />

        {/* Accent elements */}
        <Floating speed="slow">
          <div className="absolute top-20 right-10 w-72 h-72 bg-carkson-orange/10 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>
        <Floating speed="slow" className="animation-delay-2000">
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-carkson-mint/10 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>

        <div className="container-custom relative py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24 items-center">
            {/* Left side - Content */}
            <div className="max-w-4xl">
              <ScrollReveal variant="slide-up" delay={100}>
                {/* Intro label */}
                <TextReveal mode="chars" staggerDelay={30} delay={200} className="mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-carkson-orange text-sm font-medium border border-white/10">
                    TECHNOLOGY SOLUTIONS FOR A DIGITAL WORLD
                  </span>
                </TextReveal>

                {/* Headline */}
                <TextReveal mode="lines" staggerDelay={150} delay={400} className="mb-8">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold leading-[1.1] text-white">
                    Building Technology That Moves{' '}
                    <span className="text-carkson-orange animate-gradient-text bg-gradient-to-r from-carkson-orange via-carkson-mint to-carkson-orange bg-clip-text text-transparent">
                      Businesses Forward.
                    </span>
                  </h1>
                </TextReveal>

                {/* Supporting text */}
                <ScrollReveal variant="slide-up" delay={600}>
                  <div className="space-y-4 text-lg sm:text-xl text-slate-300 max-w-2xl">
                    <p className="leading-relaxed">
                      We design and develop practical digital solutions that help businesses operate smarter, connect with customers and grow with confidence.
                    </p>
                    <p className="leading-relaxed">
                      From custom software and web applications to e-commerce platforms and intelligent automation, CarksonTech turns ideas into useful technology.
                    </p>
                  </div>
                </ScrollReveal>

                {/* CTAs */}
                <ScrollReveal variant="slide-up" delay={800}>
                  <div className="flex flex-col sm:flex-row gap-4 mt-10">
                    <Link to="/contact" className="btn-primary text-lg px-8 py-4 hover-lift hover-glow tap-scale">
                      Discuss Your Project
                      <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                    </Link>
                    <Link to="/work" className="btn-outline border-white/30 text-white hover:bg-white/10 hover:border-white hover:text-white focus-visible:ring-white focus-visible:ring-offset-carkson-navy hover-lift tap-scale inline-flex items-center justify-center gap-2 text-lg px-8 py-4">
                      Explore Our Work
                      <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </ScrollReveal>
              </ScrollReveal>
            </div>

            {/* Right side - Solutions Visual */}
            <div className="hidden lg:block relative min-h-[480px] lg:min-h-[520px] xl:min-h-[580px] max-w-full">
              <ScrollReveal variant="slide-right" delay={300}>
                <HeroSolutionsVisual className="w-full h-full" />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="max-w-4xl mx-auto text-center">
              <TextReveal mode="lines" staggerDelay={100} className="mb-6">
                <h2 className="section-heading text-carkson-navy">
                  Technology Solutions Built Around Your Needs.
                </h2>
              </TextReveal>
              <div className="space-y-4 text-body-text text-lg leading-relaxed">
                <TextReveal mode="lines" staggerDelay={80} delay={200}>
                  <p>At CarksonTech, we believe technology should solve real problems and create meaningful opportunities.</p>
                  <p>We work with businesses, organisations and individuals to develop digital products and technology solutions that are reliable, functional and designed for growth.</p>
                  <p>Whether you are starting a new digital project or improving an existing system, we bring together technical expertise, practical thinking and a commitment to quality.</p>
                </TextReveal>
              </div>
              <ScrollReveal variant="fade" delay={700}>
                <Link
                  to="/about"
                  className="btn-outline mt-8 inline-flex hover-lift tap-scale"
                >
                  Learn More About Us
                  <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                </Link>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative overflow-hidden bg-[#F8FAFC] py-20 lg:py-28" aria-labelledby="services-heading">
        {/* Animated Background Layer */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          {/* Subtle dot grid pattern with radial fade */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSIjZWQ5YjQwIiBvcGFjaXR5PSIwLjA1Ii8+PC9zdmc+')] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)]"></div>
          {/* Ambient gradient blobs */}
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-carkson-mint/15 rounded-full blur-3xl animate-float-slow" style={{ animationDuration: '22s' }}></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-carkson-orange/15 rounded-full blur-3xl animate-float-slow" style={{ animationDuration: '24s', animationDelay: '-4s' }}></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <TextReveal mode="lines" staggerDelay={80} className="mb-4">
                <h2 id="services-heading" className="section-heading text-carkson-navy">What We Do</h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={80} delay={150}>
                <p className="section-subheading text-body-text">
                  Technology services designed to help businesses build, improve and grow.
                </p>
              </TextReveal>
            </div>
          </ScrollReveal>

          {/* 5-Card Grid: 3 top, 2 bottom centered */}
          <StaggeredReveal staggerDelay={100} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8">
            {services.map((service: any) => {
              const IconComponent = serviceIcons[service.name] || Code
              const isTopRow = ['Custom Web Applications', 'E-commerce Platforms', 'iOS & Android Apps'].includes(service.name)
              const isBottomRow = ['AI-Powered Features', 'Cloud Infrastructure'].includes(service.name)
              
              // Alternate icon badge colors: Orange, Mint, Orange, Mint, Orange
              const iconColors = [
                'bg-carkson-orange/10 group-hover:bg-carkson-orange',
                'bg-carkson-mint/10 group-hover:bg-carkson-mint',
                'bg-carkson-orange/10 group-hover:bg-carkson-orange',
                'bg-carkson-mint/10 group-hover:bg-carkson-mint',
                'bg-carkson-orange/10 group-hover:bg-carkson-orange',
              ]
              const iconTextColors = [
                'text-carkson-orange group-hover:text-white',
                'text-carkson-mint group-hover:text-white',
                'text-carkson-orange group-hover:text-white',
                'text-carkson-mint group-hover:text-white',
                'text-carkson-orange group-hover:text-white',
              ]
              const serviceIndex = services.findIndex((s: any) => s.id === service.id)
              const badgeColor = iconColors[serviceIndex % iconColors.length]
              const badgeTextColor = iconTextColors[serviceIndex % iconTextColors.length]
              
              return (
                <article
                  key={service.id}
                  className={`
                    relative group
                    rounded-2xl p-7
                    bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-sm
                    hover:-translate-y-1.5 hover:shadow-xl hover:border-[#ED9B40]/40
                    transition-all duration-300
                    ${isTopRow ? 'lg:col-span-2' : ''}
                    ${isBottomRow ? 'lg:col-span-2 lg:col-start-2' : ''}
                    ${isBottomRow && service.name === 'Cloud Infrastructure' ? 'lg:col-start-4' : ''}
                  `}
                >
                  <div className={`w-14 h-14 rounded-xl ${badgeColor} flex items-center justify-center mb-6 transition-all duration-300 hover-scale`}>
                    <IconComponent className={`w-7 h-7 ${badgeTextColor} transition-colors`} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-carkson-navy mb-3">{service.name}</h3>
                  <p className="text-body-text/80 mb-6 leading-relaxed">{service.short_description}</p>
                  <Link
                    to={`/services/${service.slug}`}
                    className="link-underline text-carkson-orange font-medium text-sm inline-flex items-center gap-1 hover-lift tap-scale group"
                  >
                    Learn more
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform hover-rotate" aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
            {services.length === 0 && !isLoading && (
              <div className="col-span-full lg:col-span-6 text-center py-12">
                <p className="text-body-text/60">No services available at the moment.</p>
              </div>
            )}
          </StaggeredReveal>

          <ScrollReveal variant="fade" delay={600}>
            <div className="text-center mt-12">
              <Link to="/services" className="btn-outline inline-flex hover-lift tap-scale">
                Explore Our Services
                <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <div>
                <TextReveal mode="lines" staggerDelay={100} className="mb-3">
                  <h2 className="section-heading text-carkson-navy">Turning Ideas Into Digital Products.</h2>
                </TextReveal>
                <TextReveal mode="lines" staggerDelay={80} delay={150}>
                  <p className="section-subheading text-body-text">
                    We believe the best way to demonstrate our capabilities is through the solutions we have helped build.
                  </p>
                </TextReveal>
              </div>
              <ScrollReveal variant="slide-left" delay={300}>
                <Link
                  to="/work"
                  className="btn-primary shrink-0 hover-lift hover-glow tap-scale"
                >
                  View Our Projects
                  <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                </Link>
              </ScrollReveal>
            </div>
          </ScrollReveal>

          <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project: any) => (
              <article
                key={project.id}
                className="card-interactive overflow-hidden group hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-carkson-navy/90 via-carkson-navy/80 to-carkson-mint/40 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <div className="text-center p-4">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                          <CheckCircle className="w-8 h-8 text-carkson-mint" />
                        </div>
                        <p className="text-white font-medium">{project.title}</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <span className="badge-secondary mb-3 hover-scale tap-scale">{project.category?.name || 'Project'}</span>
                  <h3 className="text-lg font-bold text-carkson-navy mb-3">{project.title}</h3>
                  <p className="text-body-text/80 text-sm mb-4 leading-relaxed">{project.short_description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <Link
                      to={`/work/${project.slug}`}
                      className="text-sm font-medium text-carkson-orange hover:text-carkson-orange-hover transition-colors link-underline inline-flex items-center gap-1.5 group"
                    >
                      View Project
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </Link>
                    {project.project_url && (
                      <a
                        href={project.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-slate-500 hover:text-carkson-navy transition-colors flex items-center gap-1 hover-lift tap-scale"
                        aria-label={`Visit ${project.title} website`}
                      >
                        <Globe className="w-4 h-4 hover-rotate transition-transform" aria-hidden="true" />
                        Live Site
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
            {projects.length === 0 && !isLoading && (
              <div className="col-span-full text-center py-12">
                <p className="text-body-text/60">No projects available at the moment.</p>
              </div>
            )}
          </StaggeredReveal>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <TextReveal mode="lines" staggerDelay={100}>
                <h2 className="section-heading text-carkson-navy mb-4">Practical Thinking. Reliable Technology. Meaningful Results.</h2>
              </TextReveal>
            </div>
          </ScrollReveal>

          <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {whyChooseUs.map((item) => (
              <article
                key={item.title}
                className="card p-6 lg:p-8 text-center hover-lift group"
              >
                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-carkson-mint/10 flex items-center justify-center group-hover:bg-carkson-mint group-hover:text-white transition-all duration-300 hover-scale">
                  <item.icon className="w-7 h-7 text-carkson-mint group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-3">{item.title}</h3>
                <p className="text-body-text/80">{item.description}</p>
              </article>
            ))}
          </StaggeredReveal>
        </div>
      </section>

      {/* Industries Section */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                <h2 className="section-heading text-carkson-navy">Technology for Different Industries.</h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={80} delay={150}>
                <p className="section-subheading text-body-text">
                  We work across different sectors, providing technology solutions suited to their needs.
                </p>
              </TextReveal>
            </div>
          </ScrollReveal>

          <StaggeredReveal staggerDelay={60} delay={200} variant="scale" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry: any) => {
              const IconComponent = industryIcons[industry.name] || Users
              return (
                <article
                  key={industry.id}
                  className="card p-6 text-center group hover-lift"
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-carkson-navy/10 flex items-center justify-center group-hover:bg-carkson-navy group-hover:text-white transition-all duration-300 hover-scale">
                    <IconComponent className="w-6 h-6 text-carkson-navy group-hover:text-white transition-colors" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-medium text-carkson-navy leading-snug">{industry.name}</h3>
                </article>
              )
            })}
            {industries.length === 0 && !isLoading && (
              <div className="col-span-full text-center py-12">
                <p className="text-body-text/60">No industries available at the moment.</p>
              </div>
            )}
          </StaggeredReveal>
        </div>
      </section>

      {/* Insights Section - placeholder */}
      <section className="section bg-white">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <div>
                <TextReveal mode="lines" staggerDelay={100} className="mb-3">
                  <h2 className="section-heading text-carkson-navy">Ideas, Insights and Technology.</h2>
                </TextReveal>
                <TextReveal mode="lines" staggerDelay={80} delay={150}>
                  <p className="section-subheading text-body-text">
                    Explore practical perspectives on software development, digital transformation, emerging technologies and building better digital experiences.
                  </p>
                </TextReveal>
              </div>
              <ScrollReveal variant="slide-left" delay={300}>
                <Link to="/insights" className="btn-outline shrink-0 hover-lift tap-scale">
                  Explore Insights
                  <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                </Link>
              </ScrollReveal>
            </div>
          </ScrollReveal>

          {/* Empty state for insights */}
          <ScrollReveal variant="scale" delay={300}>
            <div className="card p-12 lg:p-16 text-center hover-lift">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-carkson-orange/10 flex items-center justify-center hover-scale">
                <Lightbulb className="w-8 h-8 text-carkson-orange" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-carkson-navy mb-3">Insights Coming Soon</h3>
              <p className="text-body-text/80 max-w-md mx-auto mb-6">
                We're preparing thoughtful articles on technology, development practices, and digital transformation. Check back soon.
              </p>
              <Link to="/insights" className="btn-primary inline-flex hover-lift hover-glow tap-scale">
                Notify Me
                <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section bg-carkson-navy relative overflow-hidden">
        {/* Accent elements */}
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
                  Have an Idea? Let&apos;s Build Something That Works.
                </h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={100} delay={200} className="mb-10">
                <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                  Whether you need a website, a business application, an online store or a custom technology solution, let&apos;s discuss what you want to achieve.
                </p>
              </TextReveal>
              <ScrollReveal variant="fade" delay={500}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact" className="btn-primary text-lg px-8 py-4 hover-lift hover-glow tap-scale">
                    Start a Project
                    <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '')}?text=Hello%20CarksonTech,%20I%20would%20like%20to%20discuss%20a%20technology%20project.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-lg px-8 py-4 rounded-card font-semibold text-white hover-lift hover-glow tap-scale transition-all duration-300"
                    style={{
                      backgroundColor: '#25D366',
                      boxShadow: '0 4px 14px rgba(37, 211, 102, 0.4)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#1EBE5A'
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.6)'
                      e.currentTarget.style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#25D366'
                      e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 211, 102, 0.4)'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    <FaWhatsapp className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                    Chat With Us on WhatsApp
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}