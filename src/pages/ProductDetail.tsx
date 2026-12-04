import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Globe, Code, Calendar, Check, ArrowRight, ExternalLink, DollarSign } from 'lucide-react'
import { useProduct } from '../services/queries'
import type { ProductDetail } from '../services/types'

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()

  const { data: productData, isLoading, isError } = useProduct(slug || '')
  const product = productData?.data as ProductDetail | undefined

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

  if (isError || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-soft-gray">
        <div className="text-center p-8">
          <h1 className="text-3xl font-heading font-bold text-carkson-navy mb-4">Product Not Found</h1>
          <p className="text-body-text mb-6">The product you're looking for doesn't exist.</p>
          <Link to="/products" className="btn-primary">Back to Products</Link>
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
              to="/products"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-carkson-orange transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Back to Products
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="badge-secondary" style={{ backgroundColor: product.category?.color + '20', color: product.category?.color }}>
                {product.category?.name || 'Uncategorized'}
              </span>
              {product.is_featured && <span className="badge bg-carkson-orange text-white">Featured</span>}
              <span className="badge bg-green-500/10 text-green-600">{product.status}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white mb-6">
              {product.name}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
              {product.short_description}
            </p>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12 animate-slide-up">
              {/* Product Image */}
              <div className="relative aspect-[16/9] rounded-card-lg bg-slate-100 overflow-hidden">
                {product.featured_image_url && product.featured_image_url !== '' ? (
                  <img
                    src={product.featured_image_url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-carkson-orange/20 to-carkson-mint/20 flex items-center justify-center" aria-hidden="true">
                    <div className="text-center p-4">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Code className="w-10 h-10 text-white" />
                      </div>
                      <p className="text-white font-medium text-lg">Product Image</p>
                      <p className="text-white/60 mt-1">{product.name}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">About This Product</h2>
                <div className="space-y-4 text-body-text leading-relaxed">
                  <p>{product.description}</p>
                  <p>
                    Built and maintained by the CarksonTech team, this product represents our commitment to creating practical, reliable technology solutions. We handle all aspects of development, hosting, security, and ongoing improvements.
                  </p>
                </div>
              </div>

              {/* Features */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">Key Features</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4" role="list">
                  {product.features_list?.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 p-4 rounded-card bg-soft-gray">
                      <Check className="w-5 h-5 text-carkson-mint flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-body-text">{feature}</span>
                    </li>
                  ))}
                  {(!product.features_list || product.features_list.length === 0) && product.features?.split('\n').filter(Boolean).map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 p-4 rounded-card bg-soft-gray">
                      <Check className="w-5 h-5 text-carkson-mint flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-body-text">{feature.trim()}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy mb-6">Pricing</h2>
                <div className="card p-6 lg:p-8">
                  <div className="flex items-baseline gap-2 mb-4">
                    <DollarSign className="w-6 h-6 text-carkson-orange" aria-hidden="true" />
                    <span className="text-4xl font-heading font-bold text-carkson-navy">{product.pricing}</span>
                  </div>
                  <p className="text-body-text/80">Simple, transparent pricing. No hidden fees. Cancel anytime.</p>
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center">
                      Get Started
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="animate-slide-up delay-100">
              <div className="card p-6 lg:p-8 sticky top-24 space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-carkson-navy/60 uppercase tracking-wider mb-3">Product Info</h3>
                  <dl className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-slate-500">Status</dt>
                        <dd className="font-medium text-carkson-navy">{product.status}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Code className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-slate-500">Category</dt>
                        <dd className="font-medium text-carkson-navy">{product.category?.name || 'Uncategorized'}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Globe className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-slate-500">Product Website</dt>
                        <dd className="font-medium text-carkson-navy">
                          {product.website_url && product.website_url !== '#' ? (
                            <a
                              href={product.website_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-carkson-orange hover:text-carkson-orange-hover flex items-center gap-1 link-underline"
                            >
                              Visit Website
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-slate-400">Coming Soon</span>
                          )}
                        </dd>
                      </div>
                    </div>
                    {product.documentation_url && product.documentation_url !== '#' && (
                      <div className="flex items-start gap-3">
                        <Code className="w-5 h-5 text-carkson-orange flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <dt className="text-sm text-slate-500">Documentation</dt>
                          <dd className="font-medium text-carkson-navy">
                            <a
                              href={product.documentation_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-carkson-orange hover:text-carkson-orange-hover flex items-center gap-1 link-underline"
                            >
                              View Docs
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </dd>
                        </div>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-4">
                  <Link to="/contact" className="btn-primary w-full justify-center">
                    Contact Sales
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </Link>
                  <Link to="/contact" className="btn-outline w-full justify-center">
                    Request a Demo
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related CTA */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-carkson-navy mb-4">
              Looking for a Custom Solution?
            </h2>
            <p className="text-body-text mb-8 leading-relaxed">
              If our existing products don't quite fit your needs, we can build a custom software product tailored to your exact requirements.
            </p>
            <Link to="/contact" className="btn-primary inline-flex">
              Discuss Custom Development
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
