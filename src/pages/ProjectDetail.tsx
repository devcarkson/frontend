import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Globe, Code, Calendar, ArrowRight, ExternalLink } from 'lucide-react'
import { useProject } from '../services/queries'
import type { ProjectDetail } from '../services/types'

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()

  const { data: projectData, isLoading, isError } = useProject(slug || '')
  const project = projectData?.data as ProjectDetail | undefined

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white animate-pulse">
        {/* Header Skeleton */}
        <section className="bg-carkson-navy pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="container-custom">
            <div className="max-w-4xl">
              <div className="h-8 bg-white/20 rounded w-32 mb-6" />
              <div className="h-10 bg-white/20 rounded w-48 mb-4" />
              <div className="h-12 bg-white/20 rounded w-full mb-4" />
              <div className="h-10 bg-white/20 rounded w-3/4" />
            </div>
          </div>
        </section>
        {/* Content Skeleton */}
        <section className="section bg-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
              <div className="lg:col-span-2 space-y-12">
                <div className="h-64 bg-slate-200 rounded-card-lg" />
                <div className="space-y-4">
                  <div className="h-8 bg-slate-200 rounded w-48 mb-4" />
                  <div className="h-6 bg-slate-200 rounded w-full" />
                  <div className="h-6 bg-slate-200 rounded w-5/6" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-16 bg-slate-200 rounded-card" />
                  ))}
                </div>
                <div>
                  <div className="h-8 bg-slate-200 rounded w-48 mb-4" />
                  <div className="h-32 bg-slate-200 rounded-card" />
                </div>
              </div>
              <div>
                <div className="h-80 bg-slate-200 rounded-card" />
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  if (isError || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-soft-gray">
        <div className="text-center p-8">
          <h1 className="text-3xl font-heading font-bold text-carkson-navy mb-4">Project Not Found</h1>
          <p className="text-body-text mb-6">The project you're looking for doesn't exist.</p>
          <Link to="/work" className="btn-primary">Back to Our Work</Link>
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
          <div className="max-w-4xl animate-slide-up">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-carkson-orange transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Back to Our Work
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="badge-secondary" style={{ backgroundColor: project.category?.color + '20', color: project.category?.color }}>
                {project.category?.name || 'Uncategorized'}
              </span>
              {project.is_featured && <span className="badge bg-carkson-orange text-white">Featured</span>}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white mb-6">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
              {project.name} · {project.contribution || project.short_description}
            </p>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12 animate-slide-up">
              {/* Project Image */}
              <div className="relative aspect-[16/9] rounded-card-lg bg-slate-100 overflow-hidden">
                {project.featured_image_url ? (
                  <img
                    src={project.featured_image_url}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-carkson-orange/20 to-carkson-mint/20 flex items-center justify-center" aria-hidden="true">
                    <div className="text-center p-4">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Code className="w-10 h-10 text-white" />
                      </div>
                      <p className="text-white font-medium text-lg">Project Image</p>
                      <p className="text-white/60 mt-1">{project.title}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">Project Overview</h2>
                <div className="space-y-4 text-body-text leading-relaxed">
                  <p>{project.description}</p>
                </div>
              </div>

              {/* Contribution */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">Our Contribution</h2>
                <div className="prose prose-slate max-w-none text-body-text leading-relaxed">
                  {project.contribution ? (
                    <p>{project.contribution}</p>
                  ) : (
                    <p className="text-slate-400">No contribution details available.</p>
                  )}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">Technologies Used</h2>
                <div className="flex flex-wrap gap-3">
                  {project.technologies_list?.map((tech) => (
                    <span key={tech} className="badge bg-carkson-navy/10 text-carkson-navy border border-carkson-navy/20 px-4 py-2 text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="animate-slide-up delay-100">
              <div className="card p-6 lg:p-8 sticky top-24 space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-carkson-navy/60 uppercase tracking-wider mb-3">Project Details</h3>
                  <dl className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-slate-500">Completion</dt>
                        <dd className="font-medium text-carkson-navy">{project.end_date ? new Date(project.end_date).toLocaleDateString('en-GB', { year: 'numeric', month: 'long' }) : 'Ongoing'}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Code className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-slate-500">Technologies</dt>
                        <dd className="font-medium text-carkson-navy">{project.technologies_list?.length || 0} technologies</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Globe className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-slate-500">Live Website</dt>
                        <dd className="font-medium text-carkson-navy">
                          {project.project_url && project.project_url !== '#' ? (
                            <a
                              href={project.project_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-carkson-orange hover:text-carkson-orange-hover flex items-center gap-1 link-underline"
                            >
                              Visit Website
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-slate-400">Private / Internal Project</span>
                          )}
                        </dd>
                      </div>
                    </div>
                    {project.github_url && project.github_url !== '#' && (
                      <div className="flex items-start gap-3">
                        <Code className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-sm text-slate-500">Source Code</dt>
                          <dd className="font-medium text-carkson-navy">
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-carkson-orange hover:text-carkson-orange-hover flex items-center gap-1 link-underline"
                            >
                              View on GitHub
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </dd>
                        </div>
                      </div>
                    )}
                    {project.client && (
                      <div className="flex items-start gap-3">
                        <div className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true">
                          <svg fill="currentColor" viewBox="0 0 24 24"><path d="M19 21c0 1.104-1.342 2-3 2s-3-.896-3-2 1.342-2 3-2 3 .896 3 2zM20 20.877c-.604 1.062-1.826 1.877-3.3 1.877-2.362 0-4.802-1.678-5.833-3.969-.097-.217-.293-.332-.47-.332h-.21c-.178 0-.374.115-.47.332-1.031 2.291-3.47 3.969-5.833 3.969-1.474 0-2.696-.815-3.3-1.877C.493 20.116.002 18.889.002 17.5V2.5C.002 1.119 1.119.002 2.5.002h19c1.381 0 2.5 1.117 2.5 2.5v15c0 1.388-.49 2.616-1.5 3.377zM13 3.5c1.933 0 3.5 1.567 3.5 3.5S14.933 10.5 13 10.5 9.5 8.933 9.5 7 11.067 3.5 13 3.5zm-1.5 6.5c0 .827.673 1.5 1.5 1.5s1.5-.673 1.5-1.5-.673-1.5-1.5-1.5-1.5.673-1.5 1.5z"/></svg>
                        </div>
                        <div>
                          <dt className="text-sm text-slate-500">Client</dt>
                          <dd className="font-medium text-carkson-navy">{project.client}</dd>
                        </div>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-4">
                  <Link to="/contact" className="btn-primary w-full justify-center">
                    Start a Similar Project
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Projects / CTA */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-carkson-navy mb-4">
              Ready to Build Your Digital Solution?
            </h2>
            <p className="text-body-text mb-8 leading-relaxed">
              Whether you need a booking platform, e-commerce store, business website, or custom application — let's discuss your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                Discuss Your Project
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link to="/work" className="btn-outline text-lg px-8 py-4">
                View All Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
