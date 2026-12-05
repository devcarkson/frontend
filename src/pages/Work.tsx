import { Link } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight, Globe, Code, Users, Zap, Shield } from 'lucide-react'
import { useProjects, useFeaturedProjects } from '../services/queries'
import { ScrollReveal, StaggeredReveal, TextReveal, Floating } from '@/components/ui/ScrollReveal'

const processSteps = [
  { icon: Users, title: 'Discovery', description: 'Deep dive into your requirements, users, and business context.' },
  { icon: Code, title: 'Architecture', description: 'Technical design, technology selection, and project planning.' },
  { icon: Zap, title: 'Development', description: 'Iterative building with regular reviews and feedback loops.' },
  { icon: Shield, title: 'Delivery', description: 'Testing, deployment, documentation, and knowledge transfer.' },
]

export function Work() {
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const { data: projectsData, isLoading: projectsLoading } = useProjects({
    category: activeCategory !== 'All' ? activeCategory : undefined
  })
  const { data: featuredProjectsData, isLoading: featuredProjectsLoading } = useFeaturedProjects()

  const projects = projectsData?.data?.results || []
  const featuredProjects = featuredProjectsData?.data?.results || []

  const isLoading = projectsLoading || featuredProjectsLoading

  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects

  // Get unique categories from projects
  const projectCategories: string[] = ['All', ...new Set(displayProjects.map((p: any) => p.category?.name ?? '').filter(Boolean)) as unknown as Set<string>]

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
                  OUR WORK
                </span>
              </TextReveal>

              <TextReveal mode="lines" staggerDelay={150} delay={400} className="mb-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white">
                  Turning Ideas Into Digital Products
                </h1>
              </TextReveal>

              <ScrollReveal variant="slide-up" delay={600}>
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  We believe the best way to demonstrate our capabilities is through the solutions we have helped build. Explore selected projects across booking platforms, e-commerce, business websites, and other digital applications.
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          {/* Category Filter */}
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="flex flex-wrap gap-3 mb-12 justify-center" role="group" aria-label="Project categories">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:ring-offset-2 hover-scale tap-scale ${
                    category === activeCategory
                      ? 'bg-carkson-navy text-white hover-glow'
                      : 'bg-soft-gray text-carkson-navy/80 hover:bg-carkson-orange/10 hover:text-carkson-orange hover-lift'
                  }`}
                  aria-pressed={category === activeCategory}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Projects */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
              {[...Array(4)].map((_, i) => (
                <article key={i} className="card overflow-hidden animate-pulse">
                  <div className="aspect-[4/3] bg-slate-200" />
                  <div className="p-6 space-y-4">
                    <div className="h-5 bg-slate-200 rounded w-24" />
                    <div className="h-6 bg-slate-200 rounded w-3/4" />
                    <div className="h-4 bg-slate-200 rounded w-full" />
                    <div className="h-4 bg-slate-200 rounded w-1/2" />
                    <div className="flex gap-2">
                      <div className="h-6 bg-slate-200 rounded-full px-3" />
                      <div className="h-6 bg-slate-200 rounded-full px-3" />
                      <div className="h-6 bg-slate-200 rounded-full px-3" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <>
              <ScrollReveal variant="slide-up" delay={100}>
                <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-[2px]">
                  {displayProjects.map((project: any) => (
                    <article
                      key={project.id}
                      className="card-interactive overflow-hidden group hover-lift hover-glow"
                    >
                      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                        <Link to={`/work/${project.slug}`} className="block" aria-label={`View ${project.title} project details`}>
                          {project.image_url ? (
                            <img
                              src={project.image_url}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 hover-scale"
                            />
                          ) : (
                            <div
                              className="absolute inset-0 bg-gradient-to-br from-carkson-orange/20 to-carkson-mint/20 flex items-center justify-center"
                              aria-hidden="true"
                            >
                              <div className="text-center p-4">
                                <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                  <Code className="w-8 h-8 text-white" />
                                </div>
                                <p className="text-white font-medium">Project Image</p>
                                <p className="text-white/60 text-sm mt-1">{project.title}</p>
                              </div>
                            </div>
                          )}
                        </Link>
                        {project.is_featured && (
                          <span className="absolute top-4 left-4 badge-primary hover-scale tap-scale">Featured</span>
                        )}
                      </div>
                      <div className="p-6">
                        <span className="badge-secondary mb-3 hover-scale tap-scale">{project.category?.name || 'Project'}</span>
                        <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-2">{project.title}</h3>
                        <p className="text-body-text/80 text-sm mb-4 line-clamp-2">{project.short_description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {(project.technologies_list || []).slice(0, 4).map((tech: string) => (
                            <span key={tech} className="badge-navy hover-scale tap-scale">{tech}</span>
                          ))}
                          {(project.technologies_list || []).length > 4 && (
                            <span className="badge-navy hover-scale tap-scale">+{(project.technologies_list || []).length - 4} more</span>
                          )}
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                          <Link
                            to={`/work/${project.slug}`}
                            className="text-sm font-medium text-carkson-orange hover:text-carkson-orange-hover transition-colors link-underline inline-flex items-center gap-1 hover-scale tap-scale"
                          >
                            View Project
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform hover-rotate" aria-hidden="true" />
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
                  {displayProjects.length === 0 && (
                    <div className="col-span-full text-center py-12">
                      <p className="text-body-text/60">No projects found for this category.</p>
                    </div>
                  )}
                </StaggeredReveal>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal variant="scale" delay={400}>
                <div className="text-center mt-16">
                  <div className="max-w-xl mx-auto p-8 lg:p-12 card bg-carkson-navy text-white hover-lift">
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-4">
                      Have a Project in Mind?
                    </h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      We'd love to hear about your ideas and explore how we can help bring them to life.
                    </p>
                    <Link to="/contact" className="btn-primary inline-flex hover-lift hover-glow tap-scale">
                      Start a Project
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
                <h2 className="section-heading text-carkson-navy">Our Project Approach</h2>
              </TextReveal>
              <TextReveal mode="lines" staggerDelay={80} delay={150}>
                <p className="section-subheading text-body-text">
                  Every project follows a structured process designed for clarity and quality.
                </p>
              </TextReveal>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-up" delay={200}>
            <StaggeredReveal staggerDelay={120} delay={300} variant="scale" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((item) => (
                <article
                  key={item.title}
                  className="card p-6 lg:p-8 text-center group hover-lift"
                >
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
    </>
  )
}
