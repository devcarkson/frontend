import { Link } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight, Calendar, Clock, FileText, Mail, Loader2 } from 'lucide-react'
import { useArticles, useFeaturedArticles, useSubscribeNewsletter } from '../services/queries'
import { ScrollReveal, StaggeredReveal, TextReveal, Floating } from '@/components/ui/ScrollReveal'

export function Insights() {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [newsletterMessage, setNewsletterMessage] = useState('')

  const { data: articlesData, isLoading: articlesLoading } = useArticles()
  const { data: featuredArticlesData, isLoading: featuredArticlesLoading } = useFeaturedArticles()

  const subscribeNewsletter = useSubscribeNewsletter()

  const articles = articlesData?.data?.results || []
  const featuredArticles = featuredArticlesData?.data?.results || []

  const isLoading = articlesLoading || featuredArticlesLoading

  // Get unique categories from articles
  const articleCategories: string[] = ['All', ...new Set(articles.map((a: any) => a.category?.name ?? '').filter(Boolean)) as unknown as Set<string>]

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return

    setNewsletterStatus('loading')
    setNewsletterMessage('')

    try {
      await subscribeNewsletter.mutateAsync({ email: newsletterEmail, name: '' })
      setNewsletterStatus('success')
      setNewsletterMessage('Thanks for subscribing! Check your inbox for a confirmation.')
      setNewsletterEmail('')
    } catch (error: unknown) {
      setNewsletterStatus('error')
      const axiosError = error as { response?: { data?: { detail?: string; email?: string[] } } }
      setNewsletterMessage(axiosError.response?.data?.detail || axiosError.response?.data?.email?.[0] || 'Something went wrong. Please try again.')
    }
  }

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
                  INSIGHTS & ARTICLES
                </span>
              </TextReveal>

              <TextReveal mode="lines" staggerDelay={150} delay={400} className="mb-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white">
                  Sharing What We've Learned
                </h1>
              </TextReveal>

              <ScrollReveal variant="slide-up" delay={600}>
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  Practical insights on software engineering, product development, and technology strategy from our team's experience building digital products.
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          {/* Category Filter */}
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="flex flex-wrap gap-3 mb-12 justify-center" role="group" aria-label="Article categories">
              {articleCategories.map((category: string) => (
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

          {/* Featured Articles */}
          {isLoading ? (
            <div className="animate-pulse space-y-8">
              <ScrollReveal variant="slide-up" delay={100}>
                <h2 className="text-2xl font-heading font-bold text-carkson-navy mb-8">Featured Articles</h2>
              </ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {[...Array(2)].map((_, i) => (
                  <article key={i} className="card-interactive overflow-hidden group relative">
                    <div className="relative aspect-[16/9] bg-slate-200" />
                    <div className="p-6 space-y-4">
                      <div className="h-5 bg-slate-200 rounded w-24" />
                      <div className="h-6 bg-slate-200 rounded w-3/4" />
                      <div className="h-4 bg-slate-200 rounded w-full" />
                      <div className="h-4 bg-slate-200 rounded w-1/2" />
                    </div>
                  </article>
                ))}
              </div>

              <ScrollReveal variant="slide-up" delay={200}>
                <h2 className="text-2xl font-heading font-bold text-carkson-navy mb-8">All Articles</h2>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                  <article key={i} className="card-interactive overflow-hidden group">
                    <div className="relative aspect-[16/9] bg-slate-200" />
                    <div className="p-6 space-y-4">
                      <div className="h-5 bg-slate-200 rounded w-24" />
                      <div className="h-6 bg-slate-200 rounded w-3/4" />
                      <div className="h-4 bg-slate-200 rounded w-full" />
                      <div className="h-4 bg-slate-200 rounded w-1/2" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <>
              <ScrollReveal variant="slide-up" delay={100}>
                <div className="mb-12">
                  <TextReveal mode="lines" staggerDelay={80} className="mb-8">
                    <h2 className="text-2xl font-heading font-bold text-carkson-navy">Featured Articles</h2>
                  </TextReveal>
                  <StaggeredReveal staggerDelay={150} delay={200} variant="slide-up" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {featuredArticles.map((article: any) => (
                      <article
                        key={article.slug}
                        className="card-interactive overflow-hidden group relative hover-lift hover-glow"
                      >
                        <Link to={`/insights/${article.slug}`} className="block h-full">
                          <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                            {article.featured_image_url ? (
                              <img
                                src={article.featured_image_url}
                                alt={article.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 hover-scale"
                              />
                            ) : (
                              <div
                                className="absolute inset-0 bg-gradient-to-br from-carkson-orange/20 to-carkson-mint/20 flex items-center justify-center"
                                aria-hidden="true"
                              >
                                <div className="text-center p-4">
                                  <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                    <FileText className="w-8 h-8 text-white" />
                                  </div>
                                  <p className="text-white font-medium">Article Image</p>
                                  <p className="text-white/60 text-sm mt-1">{article.title}</p>
                                </div>
                              </div>
                            )}
                            {article.is_featured && (
                              <span className="absolute top-4 left-4 badge-primary hover-scale tap-scale">Featured</span>
                            )}
                          </div>
                          <div className="p-6">
                            <div className="flex flex-wrap items-center gap-3 mb-3 text-sm text-slate-500">
                              <span className="flex items-center gap-1 hover-scale tap-scale">
                                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                                {article.published_at ? new Date(article.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Unpublished'}
                              </span>
                              <span className="flex items-center gap-1 hover-scale tap-scale">
                                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                {article.reading_time} min read
                              </span>
                            </div>
                            <span className="badge-secondary mb-3 hover-scale tap-scale" style={{ backgroundColor: article.category?.color + '20', color: article.category?.color }}>{article.category?.name || 'Uncategorized'}</span>
                            <h3 className="text-xl font-heading font-semibold text-carkson-navy mb-3 group-hover:text-carkson-orange transition-colors">{article.title}</h3>
                            <p className="text-body-text/80 mb-4 line-clamp-3">{article.excerpt}</p>
                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                              <span className="text-sm font-medium text-carkson-orange hover:text-carkson-orange-hover transition-colors link-underline inline-flex items-center gap-1 hover-scale tap-scale">
                                Read Article
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform hover-rotate" aria-hidden="true" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </article>
                    ))}
                    {featuredArticles.length === 0 && (
                      <div className="col-span-full text-center py-12">
                        <p className="text-body-text/60">No featured articles available at the moment.</p>
                      </div>
                    )}
                  </StaggeredReveal>
                </div>
              </ScrollReveal>

              {/* All Articles */}
              <ScrollReveal variant="slide-up" delay={100}>
                <div className="mb-12">
                  <TextReveal mode="lines" staggerDelay={80} className="mb-8">
                    <h2 className="text-2xl font-heading font-bold text-carkson-navy">All Articles</h2>
                  </TextReveal>
                  <StaggeredReveal staggerDelay={100} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles
                      .filter((a: any) => activeCategory === 'All' || a.category?.name === activeCategory)
                      .map((article: any) => (
                        <article
                          key={article.slug}
                          className="card-interactive overflow-hidden group hover-lift hover-glow"
                        >
                          <Link to={`/insights/${article.slug}`} className="block h-full">
                            <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                              {article.featured_image_url ? (
                                <img
                                  src={article.featured_image_url}
                                  alt={article.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 hover-scale"
                                />
                              ) : (
                                <div
                                  className="absolute inset-0 bg-gradient-to-br from-carkson-orange/20 to-carkson-mint/20 flex items-center justify-center"
                                  aria-hidden="true"
                                >
                                  <div className="text-center p-4">
                                    <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                      <FileText className="w-6 h-6 text-white" />
                                    </div>
                                    <p className="text-white font-medium text-sm">Article Image</p>
                                  </div>
                                </div>
                              )}
                            </div>
                            <div className="p-6">
                              <div className="flex flex-wrap items-center gap-3 mb-3 text-sm text-slate-500">
                                <span className="flex items-center gap-1 hover-scale tap-scale">
                                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                                  {article.published_at ? new Date(article.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Unpublished'}
                                </span>
                                <span className="flex items-center gap-1 hover-scale tap-scale">
                                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                  {article.reading_time} min read
                                </span>
                              </div>
                              <span className="badge-secondary mb-3 hover-scale tap-scale" style={{ backgroundColor: article.category?.color + '20', color: article.category?.color }}>{article.category?.name || 'Uncategorized'}</span>
                              <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-2 group-hover:text-carkson-orange transition-colors">{article.title}</h3>
                              <p className="text-body-text/80 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
                              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <span className="text-sm font-medium text-carkson-orange hover:text-carkson-orange-hover transition-colors link-underline inline-flex items-center gap-1 hover-scale tap-scale">
                                  Read More
                                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform hover-rotate" aria-hidden="true" />
                                </span>
                              </div>
                            </div>
                          </Link>
                        </article>
                      ))}
                    {articles.filter((a: any) => activeCategory === 'All' || a.category?.name === activeCategory).length === 0 && (
                      <div className="col-span-full text-center py-12">
                        <p className="text-body-text/60">No articles found for this category.</p>
                      </div>
                    )}
                  </StaggeredReveal>
                </div>
              </ScrollReveal>

              {/* Newsletter CTA */}
              <ScrollReveal variant="scale" delay={300}>
                <div className="card bg-carkson-navy text-white p-8 lg:p-12 text-center hover-lift">
                  <div className="max-w-xl mx-auto">
                    <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                      <h3 className="text-2xl sm:text-3xl font-heading font-bold animate-text-glow">Stay Updated</h3>
                    </TextReveal>
                    <ScrollReveal variant="fade" delay={300}>
                      <p className="text-slate-300 mb-8 leading-relaxed">
                        Get our latest insights delivered to your inbox. No spam, unsubscribe anytime.
                      </p>
                    </ScrollReveal>
                    <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                      <input
                        type="email"
                        id="newsletter-email"
                        placeholder="Enter your email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:border-transparent hover-scale tap-scale text-base"
                        required
                        disabled={newsletterStatus === 'loading' || newsletterStatus === 'success'}
                      />
                      <button
                        type="submit"
                        className="btn-primary whitespace-nowrap hover-lift hover-glow tap-scale"
                        disabled={newsletterStatus === 'loading' || newsletterStatus === 'success'}
                      >
                        {newsletterStatus === 'loading' ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                            Subscribing...
                          </>
                        ) : newsletterStatus === 'success' ? (
                          <>
                            <Mail className="w-5 h-5" aria-hidden="true" />
                            Subscribed
                          </>
                        ) : (
                          <>
                            Subscribe
                            <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </form>
                    {newsletterMessage && (
                      <p className={`text-xs mt-4 ${newsletterStatus === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                        {newsletterMessage}
                      </p>
                    )}
                    <p className="text-xs text-slate-500 mt-4">By subscribing, you agree to our <Link to="/privacy-policy" className="underline hover:text-carkson-orange">Privacy Policy</Link>.</p>
                  </div>
                </div>
              </ScrollReveal>
            </>
          )}
        </div>
      </section>
    </>
  )
}
