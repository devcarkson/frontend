import { Link } from 'react-router-dom'
import { ArrowRight, Box, Globe, Code } from 'lucide-react'
import { useProducts, useFeaturedProducts } from '../services/queries'
import { ScrollReveal, StaggeredReveal, TextReveal, Floating } from '@/components/ui/ScrollReveal'

const emptyStateFeatures = [
  { name: 'Custom Software Products', description: 'Proprietary SaaS platforms and applications developed and owned by CarksonTech.', icon: Box },
  { name: 'Developer Tools', description: 'Utilities, libraries, and frameworks created to solve common development challenges.', icon: Code },
  { name: 'Industry Solutions', description: 'Vertical-specific products for healthcare, e-commerce, education, and more.', icon: Globe },
]

export function Products() {
  const { data: productsData, isLoading: productsLoading } = useProducts()
  const { data: featuredProductsData, isLoading: featuredProductsLoading } = useFeaturedProducts()

  const products = productsData?.data?.results || []
  const featuredProducts = featuredProductsData?.data?.results || []

  const isLoading = productsLoading || featuredProductsLoading
  const hasProducts = products.length > 0 || featuredProducts.length > 0

  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products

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
                  OUR PRODUCTS
                </span>
              </TextReveal>

              <TextReveal mode="lines" staggerDelay={150} delay={400} className="mb-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white">
                  Digital Products by CarksonTech
                </h1>
              </TextReveal>

              <ScrollReveal variant="slide-up" delay={600}>
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  Explore our proprietary software products and platforms — built, owned, and maintained by our team.
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[...Array(3)].map((_, i) => (
                <article key={i} className="card overflow-hidden animate-pulse">
                  <div className="aspect-[4/3] bg-slate-200" />
                  <div className="p-6 space-y-4">
                    <div className="h-5 bg-slate-200 rounded w-24" />
                    <div className="h-6 bg-slate-200 rounded w-3/4" />
                    <div className="h-4 bg-slate-200 rounded w-full" />
                    <div className="h-4 bg-slate-200 rounded w-1/2" />
                  </div>
                </article>
              ))}
            </div>
          ) : hasProducts ? (
            <>
              <ScrollReveal variant="slide-up" delay={100}>
                <StaggeredReveal staggerDelay={120} delay={200} variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px]">
                  {displayProducts.map((product: any) => (
                    <article
                      key={product.id}
                      className="card-interactive overflow-hidden group hover-lift hover-glow"
                    >
                      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                        <Link to={`/products/${product.slug}`} className="block" aria-label={`View ${product.name} product details`}>
                          {product.image_url ? (
                            <img
                              src={product.image_url}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 hover-scale"
                            />
                          ) : (
                            <div
                              className="absolute inset-0 bg-gradient-to-br from-carkson-orange/20 to-carkson-mint/20 flex items-center justify-center"
                              aria-hidden="true"
                            >
                              <div className="text-center p-4">
                                <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                  <Box className="w-8 h-8 text-white" />
                                </div>
                                <p className="text-white font-medium">Product Image</p>
                                <p className="text-white/60 text-sm mt-1">{product.name}</p>
                              </div>
                            </div>
                          )}
                        </Link>
                        {product.is_featured && (
                          <span className="absolute top-4 left-4 badge-primary hover-scale tap-scale">Featured</span>
                        )}
                        <span className="absolute top-4 right-4 badge bg-green-500/10 text-green-600 hover-scale tap-scale">
                          {product.status}
                        </span>
                      </div>
                      <div className="p-6">
                        <span className="badge-secondary mb-3 hover-scale tap-scale">{product.category?.name || 'Product'}</span>
                        <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-2">{product.name}</h3>
                        <p className="text-body-text/80 text-sm mb-4 line-clamp-2">{product.short_description}</p>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                          <span className="text-sm font-medium text-carkson-orange hover-scale tap-scale">{product.pricing}</span>
                          <Link
                            to={`/products/${product.slug}`}
                            className="text-sm text-carkson-orange hover:text-carkson-orange-hover transition-colors link-underline font-medium inline-flex items-center gap-1 hover-scale tap-scale"
                          >
                            View Details
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform hover-rotate" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </StaggeredReveal>
              </ScrollReveal>

              <ScrollReveal variant="fade" delay={400}>
                <div className="text-center mt-16">
                  <Link to="/contact" className="btn-outline inline-flex hover-lift hover-glow tap-scale">
                    Request a Demo
                    <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>
            </>
          ) : (
            <>
              {/* Empty State */}
              <ScrollReveal variant="slide-up" delay={100}>
                <div className="card p-12 lg:p-16 text-center mb-12 hover-lift">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-carkson-orange/10 flex items-center justify-center hover-scale">
                    <Box className="w-10 h-10 text-carkson-orange" aria-hidden="true" />
                  </div>
                  <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                    <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy">
                      Products Coming Soon
                    </h2>
                  </TextReveal>
                  <ScrollReveal variant="fade" delay={300}>
                    <p className="text-body-text/80 max-w-xl mx-auto mb-8 leading-relaxed">
                      We're currently developing proprietary software products and platforms. Our product portfolio will include SaaS platforms, developer tools, and industry-specific solutions.
                    </p>
                  </ScrollReveal>
                  <Link to="/contact" className="btn-primary inline-flex hover-lift hover-glow tap-scale">
                    Notify Me When Products Launch
                    <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>

              {/* What to Expect */}
              <ScrollReveal variant="slide-up" delay={200}>
                <StaggeredReveal staggerDelay={120} delay={300} variant="scale" className="grid md:grid-cols-3 gap-6">
                  {emptyStateFeatures.map((feature) => (
                    <article
                      key={feature.name}
                      className="card p-6 lg:p-8 text-center group hover-lift"
                    >
                      <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-carkson-mint/10 flex items-center justify-center group-hover:bg-carkson-mint group-hover:text-white transition-all duration-300 hover-scale">
                        <feature.icon className="w-7 h-7 text-carkson-mint group-hover:text-white transition-colors" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-3">{feature.name}</h3>
                      <p className="text-body-text/80">{feature.description}</p>
                    </article>
                  ))}
                </StaggeredReveal>
              </ScrollReveal>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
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
                  Interested in a Custom Product?
                </h2>
              </TextReveal>
              <ScrollReveal variant="fade" delay={300}>
                <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Have an idea for a software product? We help businesses conceptualise, design, and build proprietary digital products from the ground up.
                </p>
              </ScrollReveal>
              <Link to="/contact" className="btn-primary inline-flex text-lg px-8 py-4 hover-lift hover-glow tap-scale">
                Discuss Your Product Idea
                <ArrowRight className="w-5 h-5 hover-rotate transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
