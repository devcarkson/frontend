import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Check, ArrowRight, Building2, HeartPulse, ShoppingBag, GraduationCap, Factory, Shield, Code } from 'lucide-react'
import { useIndustry } from '../services/queries'
import { StaggeredReveal } from '@/components/ui/ScrollReveal'
import type { Industry } from '../services/types'

// Extended type for industry detail with challenges, solutions, and case studies
interface IndustryDetail extends Industry {
  case_studies?: Array<{
    title: string;
    short_description: string;
    challenge: string;
    solution: string;
    results: string;
    technologies: string;  // comma-separated string from API
    technologies_list: string[];  // array from serializer
    metrics: Array<{ label: string; value: string }>;
    testimonial: string | null;
    testimonial_author: string | null;
    testimonial_role: string | null;
    image_url: string | null;
    live_url: string;
  }>;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Factory,
  Shield,
  Code,
  Building2,
};

const colorMap: Record<string, string> = {
  'emerald-500': 'bg-emerald-500',
  'blue-500': 'bg-blue-500',
  'purple-500': 'bg-purple-500',
  'orange-500': 'bg-orange-500',
  'green-600': 'bg-green-600',
  'indigo-500': 'bg-indigo-500',
  'violet-500': 'bg-violet-500',
};

export function IndustryDetail() {
  const { slug } = useParams<{ slug: string }>()

  const { data: industryData, isLoading, isError } = useIndustry(slug || '')
  const industry = industryData?.data as IndustryDetail | undefined

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white animate-pulse">
        {/* Header Skeleton */}
        <section className="bg-carkson-navy pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="h-16 bg-white/20 rounded-xl w-16 mb-6" />
              <div className="h-8 bg-white/20 rounded w-48 mb-6" />
              <div className="h-12 bg-white/20 rounded w-full mb-4" />
              <div className="h-10 bg-white/20 rounded w-3/4" />
            </div>
          </div>
        </section>
        {/* Content Skeleton */}
        <section className="section bg-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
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
                  {[...Array(6)].map((_, i) => (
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
            <div className="mt-16">
              <div className="h-8 bg-slate-200 rounded w-64 mx-auto mb-6" />
              <div className="grid md:grid-cols-2 gap-6">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="h-48 bg-slate-200 rounded-card" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  if (isError || !industry) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-soft-gray">
        <div className="text-center p-8">
          <h1 className="text-3xl font-heading font-bold text-carkson-navy mb-4">Industry Not Found</h1>
          <p className="text-body-text mb-6">The industry page you're looking for doesn't exist.</p>
          <Link to="/industries" className="btn-primary">Back to Industries</Link>
        </div>
      </div>
    )
  }

  const Icon = iconMap[industry.icon] || Building2
  const colorClass = colorMap[industry.color] || 'bg-carkson-orange'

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
        <div className="container-custom relative">
          <div className="max-w-3xl animate-slide-up">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-carkson-orange transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Back to Industries
            </Link>
            <div className={`w-16 h-16 rounded-xl ${colorClass}/20 flex items-center justify-center mb-6`}>
              <Icon className={`w-8 h-8 ${colorClass.replace('500', '600').replace('600', '700')}`} aria-hidden="true" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white mb-6">
              {industry.name}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              {industry.description || industry.short_description}
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="animate-slide-up">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">Industry Overview</h2>
              <div className="space-y-4 text-body-text leading-relaxed">
                <p>{industry.description}</p>
                <p>
                  Our team combines technical expertise with deep industry knowledge to deliver solutions that address your specific challenges while positioning you for future growth.
                </p>
              </div>
            </div>

            <div className="animate-slide-up delay-100">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">Common Challenges</h2>
              <ul className="space-y-3" role="list">
                {industry.challenges_list?.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 rounded-card bg-soft-gray">
                    <Check className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-body-text">{challenge}</span>
                  </li>
                ))}
                {(!industry.challenges_list || industry.challenges_list.length === 0) && (
                  <li className="flex items-start gap-3 p-4 rounded-card bg-soft-gray">
                    <Check className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-body-text">Industry-specific challenges coming soon</span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Solutions */}
          <div className="mt-16 animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6 text-center">Our Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industry.solutions_list?.map((solution, index) => (
                <article key={index} className="card p-6 text-center group">
                  <Check className="w-10 h-10 mx-auto mb-4 text-carkson-mint group-hover:scale-110 transition-transform" aria-hidden="true" />
                  <h3 className="text-lg font-heading font-semibold text-carkson-navy">{solution}</h3>
                </article>
              ))}
              {(!industry.solutions_list || industry.solutions_list.length === 0) && (
                <article className="card p-6 text-center group col-span-full">
                  <p className="text-body-text">Industry-specific solutions coming soon</p>
                </article>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      {industry.case_studies && industry.case_studies.length > 0 && (
        <section className="section bg-soft-gray">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in">
              <h2 className="section-heading text-carkson-navy mb-4">Selected Work in {industry.name}</h2>
              <p className="section-subheading text-body-text">
                Real projects we've delivered for clients in this sector.
              </p>
            </div>

            <StaggeredReveal staggerDelay={100} delay={200} variant="slide-up" className="grid md:grid-cols-2 gap-6">
              {industry.case_studies.map((study) => (
                <article key={study.title} className="card p-6 lg:p-8 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-carkson-orange/10 flex items-center justify-center flex-shrink-0 group-hover:bg-carkson-orange group-hover:text-white transition-all duration-300">
                      <Code className="w-6 h-6 text-carkson-orange group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-carkson-navy">{study.title}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {study.technologies_list?.slice(0, 4).map((tech) => (
                          <span key={tech} className="badge-navy">{tech}</span>
                        ))}
                        {study.technologies_list?.length > 4 && (
                          <span className="badge-navy">+{study.technologies_list?.length - 4} more</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-body-text/80 mb-4">{study.short_description}</p>
                  {study.live_url && study.live_url !== '#' && (
                    <a
                      href={study.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-carkson-orange hover:text-carkson-orange-hover flex items-center gap-1 link-underline"
                    >
                      View Live Site
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </StaggeredReveal>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section bg-carkson-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-carkson-orange/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-carkson-mint/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" aria-hidden="true" />

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6 leading-tight">
              Ready to Solve Your {industry.name} Challenges?
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's discuss your specific requirements and explore how we can help you achieve your digital transformation goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                Start a Conversation
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link to="/work" className="btn bg-transparent border-2 border-white/20 text-white hover:bg-white/10 focus-visible:ring-white text-lg px-8 py-4">
                View All Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
