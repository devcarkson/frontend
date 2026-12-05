import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, ArrowRight, User, MessageSquare, ChevronRight } from 'lucide-react'
import { useArticle, useRelatedArticles } from '../services/queries'
import type { ArticleDetail, ArticleListItem } from '../services/types'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { RelatedArticlesCarouselWithData } from '@/components/common/RelatedArticlesCarousel'


interface TocItem {
  id: string
  text: string
  level: number
}

export function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>()

  const { data: articleData, isLoading, isError } = useArticle(slug || '')
  const article = articleData?.data as ArticleDetail | undefined

  const { data: relatedData } = useRelatedArticles(slug || '')
  const relatedArticles = (relatedData?.data?.results || []) as ArticleListItem[]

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
              <div className="flex flex-wrap items-center gap-6 text-slate-300 mt-6">
                <div className="h-6 bg-white/20 rounded w-24" />
                <div className="h-6 bg-white/20 rounded w-28" />
                <div className="h-6 bg-white/20 rounded w-32" />
              </div>
            </div>
          </div>
        </section>
        {/* Content Skeleton */}
        <section className="section bg-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-4 gap-12 lg:gap-16">
              {/* TOC Sidebar Skeleton */}
              <aside className="lg:col-span-1 hidden lg:block">
                <div className="sticky top-24">
                  <div className="card p-6">
                    <div className="h-6 bg-slate-200 rounded w-24 mb-4" />
                    <div className="space-y-3">
                      {[...Array(7)].map((_, i) => (
                        <div key={i} className="h-5 bg-slate-200 rounded w-5/6" />
                      ))}
                    </div>
                    <div className="h-6 bg-slate-200 rounded w-24 mt-6 mb-4" />
                    <div className="flex gap-3">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-10 bg-slate-200 rounded-lg w-10" />
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
              {/* Main Article Skeleton */}
              <article className="lg:col-span-3">
                <div className="relative aspect-[16/9] rounded-card-lg bg-slate-200 mb-8" />
                <div className="prose prose-slate max-w-none mb-8 p-6 bg-slate-100 rounded-card-lg border-l-4 border-slate-300">
                  <div className="h-6 bg-slate-200 rounded w-full mb-2" />
                  <div className="h-6 bg-slate-200 rounded w-5/6" />
                </div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-8 bg-slate-200 rounded-full w-24" />
                  ))}
                </div>
                <div className="prose prose-slate max-w-none space-y-8">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="space-y-4">
                      <div className="h-8 bg-slate-200 rounded w-1/3" />
                      <div className="h-5 bg-slate-200 rounded w-full" />
                      <div className="h-5 bg-slate-200 rounded w-5/6" />
                      <div className="h-5 bg-slate-200 rounded w-4/5" />
                    </div>
                  ))}
                </div>
                {/* Author Bio Skeleton */}
                <div className="mt-12 pt-8 border-t border-slate-100">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-200" />
                    <div className="flex-1">
                      <div className="h-6 bg-slate-200 rounded w-32 mb-2" />
                      <div className="h-4 bg-slate-200 rounded w-48" />
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* CTA Skeleton */}
        <section className="section bg-soft-gray">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto">
              <div className="h-10 bg-slate-200 rounded w-64 mx-auto mb-4" />
              <div className="h-5 bg-slate-200 rounded w-full mb-6" />
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="h-12 bg-slate-200 rounded-lg flex-1" />
                <div className="h-12 bg-slate-200 rounded-lg w-32" />
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  if (isError || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-soft-gray">
        <div className="text-center p-8">
          <h1 className="text-3xl font-heading font-bold text-carkson-navy mb-4">Article Not Found</h1>
          <p className="text-body-text mb-6">The article you're looking for doesn't exist.</p>
          <Link to="/insights" className="btn-primary">Back to Insights</Link>
        </div>
      </div>
    )
  }

  // Extract table of contents from HTML content
  const extractToc = (html: string): TocItem[] => {
    const headings: TocItem[] = []
    const regex = /<h([2-3])[^>]*id="([^"]+)"[^>]*>([^<]+)<\/h[2-3]>/g
    let match
    while ((match = regex.exec(html)) !== null) {
      headings.push({
        id: match[2],
        text: match[3],
        level: parseInt(match[1], 10),
      })
    }
    // If no IDs in headings, try to extract text and generate IDs
    if (headings.length === 0) {
      const simpleRegex = /<h([2-3])[^>]*>([^<]+)<\/h[2-3]>/g
      while ((match = simpleRegex.exec(html)) !== null) {
        const text = match[2]
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
        headings.push({
          id,
          text,
          level: parseInt(match[1], 10),
        })
      }
    }
    return headings
  }

  const toc = extractToc(article.content)
  const formattedDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  const readingTime = article.reading_time
    ? `${Math.ceil(article.reading_time)} min read`
    : ''

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareTitle = article.title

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
              to="/insights"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-carkson-orange transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Back to Insights
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {article.category && (
                <span className="badge-primary" style={{ backgroundColor: article.category.color + '20', color: article.category.color }}>
                  {article.category.name}
                </span>
              )}
              {article.is_featured && <span className="badge bg-carkson-orange text-white">Featured</span>}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold leading-[1.15] text-white mb-6">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-slate-300">
              {formattedDate && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                  <time dateTime={article.published_at || ''}>{formattedDate}</time>
                </div>
              )}
              {readingTime && (
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                  <span>{readingTime}</span>
                </div>
              )}
              {article.author_name && (
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" aria-hidden="true" />
                  <span>{article.author_name}</span>
                </div>
              )}
              {article.views_count !== undefined && (
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  <span>{article.views_count.toLocaleString()} views</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-12 lg:gap-16">
            {/* Table of Contents Sidebar */}
            <aside className="lg:col-span-1 hidden lg:block">
              <div className="sticky top-24">
                {toc.length > 0 && (
                  <nav className="card p-6" aria-label="Table of contents">
                    <h3 className="text-sm font-medium text-carkson-navy/60 uppercase tracking-wider mb-4">Contents</h3>
                    <ul className="space-y-2 text-sm" role="list">
                      {toc.map((item) => (
                        <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
                          <a
                            href={`#${item.id}`}
                            className="text-body-text/80 hover:text-carkson-orange transition-colors block py-1"
                          >
                            {item.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}

                {/* Share */}
                <div className="card p-6 mt-6">
                  <h3 className="text-sm font-medium text-carkson-navy/60 uppercase tracking-wider mb-4">Share This Article</h3>
                  <div className="flex gap-3">
                    <button
                      className="p-2 rounded-lg bg-soft-gray text-carkson-navy/60 hover:bg-carkson-orange/10 hover:text-carkson-orange transition-colors"
                      aria-label="Share on Twitter"
                      onClick={() => {
                        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`
                        window.open(url, '_blank', 'width=550,height=420')
                      }}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4a4.5 4.5 0 0 0 1.35 3.38 4 4 0 0 1-1.8-.7v.08a4.5 4.5 0 0 0 4.5 4.5 4.5 4.5 0 0 1-2.05.08 4.5 4.5 0 0 0 4.2 3.1 9 9 0 0 1-5.6 1.9 12.8 12.8 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8 0-.2 0-.4 0-.6A9 9 0 0 0 23 3z"/></svg>
                    </button>
                    <button
                      className="p-2 rounded-lg bg-soft-gray text-carkson-navy/60 hover:bg-carkson-orange/10 hover:text-carkson-orange transition-colors"
                      aria-label="Share on LinkedIn"
                      onClick={() => {
                        const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
                        window.open(url, '_blank', 'width=550,height=420')
                      }}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </button>
                    <button
                      className="p-2 rounded-lg bg-soft-gray text-carkson-navy/60 hover:bg-carkson-orange/10 hover:text-carkson-orange transition-colors"
                      aria-label="Copy link"
                      onClick={() => {
                        navigator.clipboard.writeText(shareUrl)
                      }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
                    </button>
                    <button
                      className="p-2 rounded-lg bg-soft-gray text-carkson-navy/60 hover:bg-carkson-orange/10 hover:text-carkson-orange transition-colors"
                      aria-label="Share via email"
                      onClick={() => {
                        const url = `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`
                        window.location.href = url
                      }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Article */}
            <article className="lg:col-span-3 animate-slide-up">
              {/* Featured Image */}
              <div className="relative aspect-[16/9] rounded-card-lg bg-slate-100 overflow-hidden mb-8">
                {article.featured_image_url ? (
                  <img
                    src={article.featured_image_url}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-carkson-orange/20 to-carkson-mint/20 flex items-center justify-center" aria-hidden="true">
                    <div className="text-center p-4">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/></svg>
                      </div>
                      <p className="text-white font-medium text-lg">Article Image</p>
                      <p className="text-white/60 mt-1">{article.title}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Excerpt */}
              <div className="prose prose-slate max-w-none mb-8 p-6 bg-soft-gray rounded-card-lg border-l-4 border-carkson-orange">
                <p className="text-lg text-body-text leading-relaxed m-0">{article.excerpt}</p>
              </div>

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {article.tags.map((tag) => (
                    <span key={tag.id || tag.name} className="badge bg-carkson-navy/10 text-carkson-navy border border-carkson-navy/20">
                      {tag.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Content */}
              <div className="prose prose-slate max-w-none">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => <h1 className="text-3xl font-heading font-bold text-carkson-navy mt-10 mb-4 first:mt-0">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-2xl font-heading font-bold text-carkson-navy mt-10 mb-4 pb-2 border-b border-slate-100">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-xl font-heading font-semibold text-carkson-navy mt-8 mb-3">{children}</h3>,
                    h4: ({ children }) => <h4 className="text-lg font-heading font-semibold text-carkson-navy mt-6 mb-2">{children}</h4>,
                    p: ({ children }) => <p className="text-body-text leading-relaxed my-4">{children}</p>,
                    ul: ({ children }) => <ul className="list-disc list-inside space-y-2 my-4 pl-4">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal list-inside space-y-2 my-4 pl-4">{children}</ol>,
                    li: ({ children }) => <li className="text-body-text leading-relaxed">{children}</li>,
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-carkson-orange pl-6 py-2 my-6 bg-soft-gray rounded-r-lg italic text-body-text/90">
                        {children}
                      </blockquote>
                    ),
                    code: ({ children, ...props }) => (
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm font-mono text-carkson-orange" {...props}>
                        {children}
                      </code>
                    ),
                    pre: ({ children, ...props }) => (
                      <pre className="bg-slate-900 text-slate-100 p-5 rounded-lg overflow-x-auto my-6" {...props}>
                        {children}
                      </pre>
                    ),
                    a: ({ children, href, ...props }) => (
                      <a href={href} className="text-carkson-orange hover:text-carkson-orange-hover underline underline-offset-2 hover:no-underline transition-colors" target="_blank" rel="noopener noreferrer" {...props}>
                        {children}
                      </a>
                    ),
                    strong: ({ children }) => <strong className="font-semibold text-carkson-navy">{children}</strong>,
                    em: ({ children }) => <em className="italic text-body-text">{children}</em>,
                    hr: () => <hr className="border-slate-200 my-10" />,
                    table: ({ children }) => (
                      <div className="overflow-x-auto my-6">
                        <table className="min-w-full divide-y divide-slate-200">{children}</table>
                      </div>
                    ),
                    thead: ({ children }) => (
                      <thead className="bg-soft-gray">{children}</thead>
                    ),
                    tbody: ({ children }) => <tbody className="divide-y divide-slate-100">{children}</tbody>,
                    tr: ({ children }) => <tr className="hover:bg-slate-50">{children}</tr>,
                    th: ({ children }) => (
                      <th className="px-4 py-3 text-left text-sm font-semibold text-carkson-navy uppercase tracking-wider">{children}</th>
                    ),
                    td: ({ children }) => (
                      <td className="px-4 py-3 text-sm text-body-text">{children}</td>
                    ),
                    img: ({ src, alt, ...props }) => (
                      <img
                        src={src}
                        alt={alt}
                        className="rounded-lg my-6 max-w-full h-auto shadow-sm"
                        loading="lazy"
                        {...props}
                      />
                    ),
                  }}
                >
                  {article.content}
                </ReactMarkdown>
              </div>

              {/* Author Bio */}
              <div className="mt-12 pt-8 border-t border-slate-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-carkson-orange/10 flex items-center justify-center flex-shrink-0">
                    {article.author_email ? (
                      <span className="text-sm font-bold text-carkson-orange">
                        {article.author_name?.charAt(0) || 'A'}
                      </span>
                    ) : (
                      <User className="w-6 h-6 text-carkson-orange" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-carkson-navy">{article.author_name || 'CarksonTech Team'}</h4>
                    <p className="text-body-text/80 text-sm mt-1">Our team of engineers, designers, and strategists share insights from building digital products.</p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Related Articles Carousel */}
      {relatedArticles.length > 0 && (
        <section className="section bg-white" aria-labelledby="related-articles-heading">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-10">
              <h2 id="related-articles-heading" className="section-heading text-carkson-navy">
                Related Articles
              </h2>
              <Link
                to="/insights"
                className="text-sm font-medium text-carkson-orange hover:text-carkson-orange-hover flex items-center gap-1 link-underline hidden sm:inline-flex"
              >
                View All
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
            <RelatedArticlesCarouselWithData articles={relatedArticles} />
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-carkson-navy mb-4">
              Want More Insights?
            </h2>
            <p className="text-body-text mb-8 leading-relaxed">
              Subscribe to our newsletter for the latest articles delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="newsletter-email-article" className="sr-only">Email address</label>
              <input
                type="email"
                id="newsletter-email-article"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white border border-slate-200 text-carkson-navy placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:border-transparent"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </form>
            <p className="text-xs text-slate-500 mt-4">By subscribing, you agree to our <a href="/privacy-policy" className="underline hover:text-carkson-orange">Privacy Policy</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
