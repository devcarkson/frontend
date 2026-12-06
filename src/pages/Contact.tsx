import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle, AlertCircle, Loader2, PhoneCall } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useCreateEnquiry } from '../services/queries'
import { ScrollReveal, StaggeredReveal, TextReveal, Floating } from '@/components/ui/ScrollReveal'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  phone: z.string().optional(),
  subject: z.enum(['general', 'project', 'partnership', 'careers', 'support', 'other'], {
    required_error: 'Please select a subject',
  }),
  message: z.string().min(20, 'Message must be at least 20 characters'),
  privacy: z.boolean().refine((val) => val === true, {
    message: 'You must accept the privacy policy',
  }),
})

type ContactFormData = z.infer<typeof contactSchema>

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    details: ['hello@carksontech.com', 'support@carksontech.com'],
    action: 'mailto:hello@carksontech.com',
    label: 'Send Email',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+44 20 7946 0123', 'Mon–Fri, 9am–6pm GMT'],
    action: 'tel:+442079460123',
    label: 'Call Now',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['128 City Road', 'London EC1V 2NX, United Kingdom'],
    action: 'https://maps.google.com/?q=128+City+Road,+London+EC1V+2NX',
    label: 'Get Directions',
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp',
    details: ['+234 813 882 4521', 'Quick response during business hours'],
    action: 'https://wa.me/2348138824521?text=Hi%20CarksonTech%2C%20I%27d%20like%20to%20discuss%20a%20project.',
    label: 'Chat on WhatsApp',
    isWhatsApp: true,
  },
]

const subjects = [
  { value: 'general', label: 'General Enquiry' },
  { value: 'project', label: 'New Project' },
  { value: 'partnership', label: 'Partnership Opportunity' },
  { value: 'careers', label: 'Careers' },
  { value: 'support', label: 'Technical Support' },
  { value: 'other', label: 'Other' },
]

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const createEnquiry = useCreateEnquiry()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: 'general',
      privacy: false,
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting')
    setErrorMessage('')

    try {
      await createEnquiry.mutateAsync({
        name: data.name,
        email: data.email,
        company: data.company,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
      })

      setSubmitStatus('success')
      reset()
    } catch (error: unknown) {
      setSubmitStatus('error')
      const axiosError = error as { response?: { data?: { detail?: string; non_field_errors?: string[] } } }
      setErrorMessage(axiosError.response?.data?.detail || axiosError.response?.data?.non_field_errors?.[0] || 'Failed to submit form. Please try again or contact us directly.')
    }
  }

  const whatsappMessage = encodeURIComponent(
    "Hi CarksonTech, I'd like to discuss a project. Please get back to me at your earliest convenience."
  )
  const whatsappUrl = `https://wa.me/2348138824521?text=${whatsappMessage}`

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
                  GET IN TOUCH
                </span>
              </TextReveal>

              <TextReveal mode="lines" staggerDelay={150} delay={400} className="mb-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white">
                  Let's Start a Conversation
                </h1>
              </TextReveal>

              <ScrollReveal variant="slide-up" delay={600}>
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  Have a project in mind? Need technical advice? Just want to say hello? We'd love to hear from you.
                  Our team typically responds within 24 hours.
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact Info Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Contact Methods */}
                <ScrollReveal variant="slide-up" delay={100}>
                  <div className="card p-6 hover-lift">
                    <TextReveal mode="lines" staggerDelay={80} className="mb-6">
                      <h3 className="text-lg font-heading font-semibold text-carkson-navy">Ways to Reach Us</h3>
                    </TextReveal>
                    <StaggeredReveal staggerDelay={100} delay={150} variant="slide-up" className="space-y-6">
                      {contactInfo.map((item, index) => (
                        <div key={index} className="flex items-start gap-4 hover-lift">
                          <div className="w-12 h-12 rounded-xl bg-carkson-orange/10 flex items-center justify-center flex-shrink-0 hover-scale">
                            <item.icon className="w-6 h-6 text-carkson-orange" aria-hidden="true" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-carkson-navy">{item.title}</h4>
                            <div className="space-y-1 mt-1">
                              {item.details.map((detail, i) => (
                                <p key={i} className="text-body-text/80 text-sm">{detail}</p>
                              ))}
                            </div>
                            <a
                              href={item.action}
                              target={item.isWhatsApp ? '_blank' : undefined}
                              rel={item.isWhatsApp ? 'noopener noreferrer' : undefined}
                              className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-carkson-orange hover:text-carkson-orange-hover transition-colors link-underline hover-scale tap-scale"
                            >
                              {item.label}
                              {item.isWhatsApp ? (
                                <PhoneCall className="w-4 h-4 hover-rotate transition-transform" aria-hidden="true" />
                              ) : (
                                <svg className="w-4 h-4 hover-rotate transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                              )}
                            </a>
                          </div>
                        </div>
                      ))}
                    </StaggeredReveal>
                  </div>
                </ScrollReveal>

                {/* Quick Links */}
                <ScrollReveal variant="slide-up" delay={200}>
                  <div className="card p-6 hover-lift">
                    <TextReveal mode="lines" staggerDelay={80} className="mb-4">
                      <h3 className="text-lg font-heading font-semibold text-carkson-navy">Quick Links</h3>
                    </TextReveal>
                    <StaggeredReveal staggerDelay={80} delay={100} variant="slide-up" className="space-y-3">
                      <li>
                        <a href="/services" className="text-body-text/80 hover:text-carkson-orange transition-colors link-underline hover-lift inline-block">Our Services</a>
                      </li>
                      <li>
                        <a href="/work" className="text-body-text/80 hover:text-carkson-orange transition-colors link-underline hover-lift inline-block">View Our Work</a>
                      </li>
                      <li>
                        <a href="/products" className="text-body-text/80 hover:text-carkson-orange transition-colors link-underline hover-lift inline-block">Explore Products</a>
                      </li>
                      <li>
                        <a href="/insights" className="text-body-text/80 hover:text-carkson-orange transition-colors link-underline hover-lift inline-block">Read Insights</a>
                      </li>
                    </StaggeredReveal>
                  </div>
                </ScrollReveal>

                {/* Office Hours */}
                <ScrollReveal variant="slide-up" delay={300}>
                  <div className="card p-6 bg-soft-gray hover-lift">
                    <TextReveal mode="lines" staggerDelay={80} className="mb-4">
                      <h3 className="text-lg font-heading font-semibold text-carkson-navy">Office Hours</h3>
                    </TextReveal>
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-body-text/80">Monday – Friday</dt>
                        <dd className="font-medium text-carkson-navy">9:00 AM – 6:00 PM GMT</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-body-text/80">Saturday</dt>
                        <dd className="font-medium text-carkson-navy">Closed</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-body-text/80">Sunday</dt>
                        <dd className="font-medium text-carkson-navy">Closed</dd>
                      </div>
                    </dl>
                    <p className="text-xs text-slate-500 mt-4">We respond to all enquiries within 24 hours on business days.</p>
                  </div>
                </ScrollReveal>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ScrollReveal variant="slide-up" delay={100}>
                {submitStatus === 'success' ? (
                  <div className="card p-8 lg:p-12 text-center hover-lift" role="status">
                    <ScrollReveal variant="scale" delay={100}>
                      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-carkson-mint/10 flex items-center justify-center hover-scale">
                        <CheckCircle className="w-8 h-8 text-carkson-mint" aria-hidden="true" />
                      </div>
                    </ScrollReveal>
                    <TextReveal mode="lines" staggerDelay={100} delay={200} className="mb-4">
                      <h2 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy">
                        Message Sent Successfully!
                      </h2>
                    </TextReveal>
                    <ScrollReveal variant="fade" delay={400}>
                      <p className="text-body-text mb-8 max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out. We've received your message and will get back to you within 24 hours.
                        In the meantime, feel free to explore our <a href="/work" className="underline text-carkson-orange hover:text-carkson-orange-hover">recent work</a> or read our latest <a href="/insights" className="underline text-carkson-orange hover:text-carkson-orange-hover">insights</a>.
                      </p>
                    </ScrollReveal>
                    <ScrollReveal variant="scale" delay={500}>
                      <button
                        onClick={() => setSubmitStatus('idle')}
                        className="btn-primary hover-lift hover-glow tap-scale"
                      >
                        Send Another Message
                      </button>
                    </ScrollReveal>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="card p-6 lg:p-8 hover-lift" noValidate>
                    {submitStatus === 'error' && (
                      <ScrollReveal variant="slide-up" delay={50}>
                        <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3" role="alert">
                          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                          <p className="text-red-700 text-sm">{errorMessage}</p>
                        </div>
                      </ScrollReveal>
                    )}

                    <StaggeredReveal staggerDelay={80} delay={100} variant="slide-up" className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-carkson-navy mb-2">
                            Full Name <span className="text-carkson-orange" aria-hidden="true">*</span>
                          </label>
                          <input
                            {...register('name')}
                            id="name"
                            type="text"
                            placeholder="John Smith"
                            className={`w-full px-4 py-3 rounded-lg border bg-white text-carkson-navy placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:border-transparent transition-colors hover-scale tap-scale ${
                              errors.name ? 'border-red-300 focus-visible:ring-red-500' : 'border-slate-200 hover:border-slate-300'
                            }`}
                            aria-invalid={errors.name ? 'true' : 'false'}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                            disabled={submitStatus === 'submitting'}
                          />
                          {errors.name && (
                            <p id="name-error" className="mt-1.5 text-sm text-red-600" role="alert">
                              {errors.name.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-carkson-navy mb-2">
                            Email Address <span className="text-carkson-orange" aria-hidden="true">*</span>
                          </label>
                          <input
                            {...register('email')}
                            id="email"
                            type="email"
                            placeholder="john@company.com"
                            className={`w-full px-4 py-3 rounded-lg border bg-white text-carkson-navy placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:border-transparent transition-colors hover-scale tap-scale ${
                              errors.email ? 'border-red-300 focus-visible:ring-red-500' : 'border-slate-200 hover:border-slate-300'
                            }`}
                            aria-invalid={errors.email ? 'true' : 'false'}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            disabled={submitStatus === 'submitting'}
                          />
                          {errors.email && (
                            <p id="email-error" className="mt-1.5 text-sm text-red-600" role="alert">
                              {errors.email.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium text-carkson-navy mb-2">
                            Company (Optional)
                          </label>
                          <input
                            {...register('company')}
                            id="company"
                            type="text"
                            placeholder="Acme Corporation"
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-carkson-navy placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:border-transparent transition-colors hover:border-slate-300 hover-scale tap-scale"
                            disabled={submitStatus === 'submitting'}
                          />
                        </div>

                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-carkson-navy mb-2">
                            Phone (Optional)
                          </label>
                          <input
                            {...register('phone')}
                            id="phone"
                            type="tel"
                            placeholder="+44 20 7946 0123"
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-carkson-navy placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:border-transparent transition-colors hover:border-slate-300 hover-scale tap-scale"
                            disabled={submitStatus === 'submitting'}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-carkson-navy mb-2">
                          Subject <span className="text-carkson-orange" aria-hidden="true">*</span>
                        </label>
                        <select
                          {...register('subject')}
                          id="subject"
                          className={`w-full px-4 py-3 rounded-lg border bg-white text-carkson-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:border-transparent transition-colors hover-scale tap-scale ${
                            errors.subject ? 'border-red-300 focus-visible:ring-red-500' : 'border-slate-200 hover:border-slate-300'
                          }`}
                          aria-invalid={errors.subject ? 'true' : 'false'}
                          aria-describedby={errors.subject ? 'subject-error' : undefined}
                          disabled={submitStatus === 'submitting'}
                        >
                          <option value="" disabled>Select a subject</option>
                          {subjects.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                        {errors.subject && (
                          <p id="subject-error" className="mt-1.5 text-sm text-red-600" role="alert">
                            {errors.subject.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-carkson-navy mb-2">
                          Message <span className="text-carkson-orange" aria-hidden="true">*</span>
                        </label>
                        <textarea
                          {...register('message')}
                          id="message"
                          rows={6}
                          placeholder="Tell us about your project, timeline, budget, or any specific requirements..."
                          className={`w-full px-4 py-3 rounded-lg border bg-white text-carkson-navy placeholder-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:border-transparent transition-colors resize-y min-h-[140px] hover-scale tap-scale ${
                            errors.message ? 'border-red-300 focus-visible:ring-red-500' : 'border-slate-200 hover:border-slate-300'
                          }`}
                          aria-invalid={errors.message ? 'true' : 'false'}
                          aria-describedby={errors.message ? 'message-error' : undefined}
                          disabled={submitStatus === 'submitting'}
                        />
                        {errors.message && (
                          <p id="message-error" className="mt-1.5 text-sm text-red-600" role="alert">
                            {errors.message.message}
                          </p>
                        )}
                        <p className="mt-1.5 text-xs text-slate-500">Minimum 20 characters</p>
                      </div>

                      <div>
                        <div className="flex items-start gap-3">
                          <input
                            {...register('privacy')}
                            id="privacy"
                            type="checkbox"
                            className="w-4 h-4 mt-0.5 rounded border-slate-300 text-carkson-orange focus:ring-carkson-orange focus:ring-2 focus:ring-offset-2 hover-scale tap-scale"
                            aria-invalid={errors.privacy ? 'true' : 'false'}
                            aria-describedby={errors.privacy ? 'privacy-error' : undefined}
                            disabled={submitStatus === 'submitting'}
                          />
                          <label htmlFor="privacy" className="text-sm text-body-text/80 leading-relaxed cursor-pointer">
                            I agree to the <a href="/privacy-policy" className="underline text-carkson-orange hover:text-carkson-orange-hover hover-lift">Privacy Policy</a> and consent to CarksonTech storing my submitted information to respond to my enquiry.
                            <span className="text-carkson-orange" aria-hidden="true">*</span>
                          </label>
                        </div>
                        {errors.privacy && (
                          <p id="privacy-error" className="mt-1.5 text-sm text-red-600" role="alert">
                            {errors.privacy.message}
                          </p>
                        )}
                      </div>

                      <ScrollReveal variant="scale" delay={200}>
                        <button
                          type="submit"
                          disabled={submitStatus === 'submitting'}
                          className="w-full sm:w-auto btn-primary disabled:opacity-50 disabled:cursor-not-allowed hover-lift hover-glow tap-scale"
                        >
                          {submitStatus === 'submitting' ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin mr-2" aria-hidden="true" />
                              Sending...
                            </>
                          ) : (
                            <>
                              Send Message
                              <Send className="w-5 h-5 ml-2 hover-rotate transition-transform" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </ScrollReveal>

                      <p className="text-xs text-slate-500 mt-4 text-center sm:text-left">
                        By submitting this form, you agree to our <a href="/privacy-policy" className="underline hover:text-carkson-orange hover-lift">Privacy Policy</a> and <a href="/terms" className="underline hover:text-carkson-orange hover-lift">Terms of Service</a>.
                      </p>
                    </StaggeredReveal>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA Section */}
      <section className="section bg-soft-gray relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-carkson-orange/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-carkson-mint/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" aria-hidden="true" />
        <Floating speed="slow">
          <div className="absolute top-1/4 left-1/4 w-36 h-36 bg-carkson-orange/5 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>
        <Floating speed="normal" className="delay-1000">
          <div className="absolute bottom-1/4 right-1/4 w-28 h-28 bg-carkson-mint/5 rounded-full blur-3xl" aria-hidden="true" />
        </Floating>

        <div className="container-custom relative">
          <ScrollReveal variant="slide-up" delay={100}>
            <div className="max-w-2xl mx-auto text-center">
                  <TextReveal mode="lines" staggerDelay={100} className="mb-4">
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6 hover-lift hover-glow">
                      <FaWhatsapp className="w-5 h-5 text-[#25D366] hover-scale tap-scale" aria-hidden="true" />
                      Prefer WhatsApp?
                    </div>
                  </TextReveal>

              <TextReveal mode="lines" staggerDelay={100} delay={200} className="mb-4">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-carkson-navy">
                  Get a Faster Response on WhatsApp
                </h3>
              </TextReveal>

              <ScrollReveal variant="fade" delay={400}>
                <p className="text-body-text mb-8 leading-relaxed">
                  Skip the form and chat with us directly. Our team monitors WhatsApp during business hours and typically responds within minutes.
                </p>
              </ScrollReveal>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 text-white rounded-card font-semibold text-lg hover:bg-green-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 hover-lift hover-glow tap-scale animate-text-glow"
              >
                <FaWhatsapp className="w-6 h-6 hover-rotate transition-transform" aria-hidden="true" />
                Chat on WhatsApp
              </a>

              <p className="text-xs text-slate-500 mt-4">Opens in WhatsApp Web or mobile app</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
