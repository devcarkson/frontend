import { Link } from 'react-router-dom'
import { ArrowLeft, FileText, Clock, Gavel, Shield, Lock, Mail, XCircle, Globe, Handshake, PenTool, Server, CreditCard, RefreshCw } from 'lucide-react'

export function Terms() {
  const lastUpdated = '15 November 2024'
  const effectiveDate = '15 November 2024'
  const version = '1.0'

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction and Acceptance',
      icon: FileText,
      content: `
        <p>Welcome to CarksonTech Limited ("Company", "we", "our", "us"). These Terms of Service ("Terms", "Agreement") govern your access to and use of our website at <a href="https://carksontech.com" className="underline text-carkson-orange hover:text-carkson-orange-hover">carksontech.com</a> (the "Site") and any services we provide (the "Services").</p>
        <p>By accessing or using the Site or Services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, you may not access or use the Site or Services.</p>
        <p>These Terms constitute a legally binding agreement between you and CarksonTech Limited, a company registered in England and Wales under company number [12345678], with registered office at 128 City Road, London EC1V 2NX, United Kingdom.</p>
      `,
    },
    {
      id: 'services',
      title: '2. Description of Services',
      icon: Server,
      content: `
        <p>CarksonTech provides professional software development, consulting, and digital product services, including but not limited to:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Custom software development (web, mobile, desktop)</li>
          <li>Cloud architecture and DevOps consulting</li>
          <li>UI/UX design and product strategy</li>
          <li>Legacy system modernisation</li>
          <li>SaaS platform development</li>
          <li>Technical advisory and CTO-as-a-service</li>
          <li>Digital products and platforms (as listed on our Products page)</li>
        </ul>
        <p className="mt-4">Specific services are governed by separate Statements of Work (SoW), Master Services Agreements (MSA), or project proposals ("Service Agreements") which take precedence over these general Terms for the specific engagement.</p>
        <p>We reserve the right to modify, suspend, or discontinue any Service at any time without notice, except where governed by a Service Agreement.</p>
      `,
    },
    {
      id: 'user-obligations',
      title: '3. User Obligations and Acceptable Use',
      icon: Shield,
      content: `
        <p>As a condition of using the Site and Services, you agree to:</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3">3.1 Lawful Use</h3>
        <p>Use the Site and Services only for lawful purposes and in accordance with these Terms. You must not:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Violate any applicable law, regulation, or third-party rights</li>
          <li>Transmit harmful, offensive, or illegal content</li>
          <li>Attempt to gain unauthorised access to our systems or networks</li>
          <li>Interfere with or disrupt the Site or Services</li>
          <li>Use automated systems to scrape or extract data without permission</li>
          <li>Impersonate any person or entity</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">3.2 Account Responsibility</h3>
        <p>If you create an account for any of our Services, you are responsible for:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Maintaining the confidentiality of your credentials</li>
          <li>All activities that occur under your account</li>
          <li>Providing accurate and current registration information</li>
          <li>Notifying us immediately of any unauthorised use</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">3.3 Enquiries and Communications</h3>
        <p>When submitting enquiries or contacting us, you agree to provide accurate information and not to use our contact forms for spam, solicitation, or automated submissions.</p>
      `,
    },
    {
      id: 'intellectual-property',
      title: '4. Intellectual Property Rights',
      icon: PenTool,
      content: `
        <h3 className="text-lg font-semibold text-carkson-navy mb-3">4.1 Our Intellectual Property</h3>
        <p>The Site and its original content, features, and functionality (excluding User Content) are and will remain the exclusive property of CarksonTech Limited and its licensors. The Site is protected by copyright, trademark, and other laws of the United Kingdom and foreign countries.</p>
        <p>Our trademarks, service marks, logos, and trade names ("Marks") may not be used in connection with any product or service without our prior written consent.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">4.2 Client Work Product</h3>
        <p>For custom development services governed by a Service Agreement, intellectual property rights in deliverables are addressed in the specific Service Agreement. Typically, upon full payment, clients receive ownership of custom-developed work product, while we retain rights to our pre-existing frameworks, libraries, and methodologies.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">4.3 Feedback</h3>
        <p>Any feedback, suggestions, or ideas you provide regarding our Site or Services ("Feedback") is voluntary. You grant us a perpetual, irrevocable, royalty-free licence to use, modify, and incorporate Feedback without compensation or attribution.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">4.4 Licence to Use Site</h3>
        <p>Subject to these Terms, we grant you a limited, non-exclusive, non-transferable, revocable licence to access and use the Site for your personal, non-commercial purposes or for evaluating our Services.</p>
      `,
    },
    {
      id: 'enquiries-quotes',
      title: '5. Enquiries, Quotes, and Engagement',
      icon: Handshake,
      content: `
        <h3 className="text-lg font-semibold text-carkson-navy mb-3">5.1 Enquiries</h3>
        <p>Submitting an enquiry through our contact form, email, or other channels does not create a contractual relationship. It constitutes an invitation to treat.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">5.2 Quotes and Proposals</h3>
        <p>Quotes and proposals are valid for 30 days from date of issue unless otherwise stated. They are estimates based on information provided and may change if scope or requirements change.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">5.3 Engagement</h3>
        <p>A binding engagement is formed only upon:</p>
        <ol className="list-decimal list-inside space-y-2 mt-3">
          <li>Mutual execution of a Service Agreement (MSA, SoW, or proposal acceptance)</li>
          <li>Receipt of any required deposit or initial payment</li>
          <li>Clear definition of scope, timeline, and deliverables</li>
        </ol>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">5.4 Changes to Scope</h3>
        <p>Changes to agreed scope require a written Change Order signed by both parties, which may affect timeline and cost.</p>
      `,
    },
    {
      id: 'payment',
      title: '6. Payment Terms',
      icon: CreditCard,
      content: `
        <h3 className="text-lg font-semibold text-carkson-navy mb-3">6.1 Fees</h3>
        <p>Fees for Services are set out in the applicable Service Agreement. All amounts are in GBP (£) unless otherwise agreed and are exclusive of VAT (where applicable).</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">6.2 Payment Schedule</h3>
        <p>Typical payment terms (subject to Service Agreement):</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>30–50% deposit upon engagement</li>
          <li>Milestone payments as defined in the SoW</li>
          <li>Final payment upon delivery/acceptance</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">6.3 Late Payment</h3>
        <p>Late payments incur interest at 4% above the Bank of England base rate per annum (or the maximum permitted by law), plus reasonable collection costs. We reserve the right to suspend Services for overdue accounts.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">6.4 Expenses</h3>
        <p>Pre-approved third-party expenses (licences, hosting, travel) are billed at cost plus 15% administration fee unless otherwise agreed.</p>
      `,
    },
    {
      id: 'confidentiality',
      title: '7. Confidentiality',
      icon: Lock,
      content: `
        <p>Both parties agree to keep confidential all non-public information disclosed during the engagement ("Confidential Information"), including trade secrets, business plans, technical data, and client lists.</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Confidential Information excludes information that is publicly known, independently developed, or rightfully received from a third party without restriction.</li>
          <li>Confidentiality obligations survive termination of any engagement for 3 years (or longer for trade secrets).</li>
          <li>Either party may disclose Confidential Information if required by law, provided the other party is notified (where legally permissible).</li>
        </ul>
      `,
    },
    {
      id: 'warranties-disclaimers',
      title: '8. Warranties and Disclaimers',
      icon: Shield,
      content: `
        <h3 className="text-lg font-semibold text-carkson-navy mb-3">8.1 Our Warranties</h3>
        <p>We warrant that:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Services will be performed with reasonable skill and care</li>
          <li>Deliverables will materially conform to agreed specifications</li>
          <li>We have the right to grant the licences set forth in Service Agreements</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">8.2 Disclaimers</h3>
        <p className="font-semibold">TO THE MAXIMUM EXTENT PERMITTED BY LAW:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>THE SITE AND SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE"</li>
          <li>WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT</li>
          <li>WE DO NOT WARRANT UNINTERRUPTED, ERROR-FREE, OR SECURE OPERATION</li>
          <li>WE ARE NOT RESPONSIBLE FOR THIRD-PARTY SERVICES, APIS, OR INTEGRATIONS</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">8.3 Consumer Rights</h3>
        <p>Nothing in these Terms excludes or limits your statutory rights as a consumer under UK law (Consumer Rights Act 2015) that cannot be excluded.</p>
      `,
    },
    {
      id: 'limitation-liability',
      title: '9. Limitation of Liability',
      icon: Gavel,
      content: `
        <h3 className="text-lg font-semibold text-carkson-navy mb-3">9.1 General Limitation</h3>
        <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL CARKSONTECH BE LIABLE FOR:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES</li>
          <li>LOSS OF PROFITS, REVENUE, DATA, OR BUSINESS OPPORTUNITIES</li>
          <li>INTERRUPTION OF BUSINESS OR SERVICE UNAVAILABILITY</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">9.2 Liability Cap</h3>
        <p>Our total aggregate liability for any claims arising from or related to the Services shall not exceed the total fees paid by you in the 12 months preceding the claim (or £10,000, whichever is greater), except for liability that cannot be limited by law (fraud, death, personal injury).</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">9.3 Exceptions</h3>
        <p>Nothing in these Terms limits liability for: fraud, death or personal injury caused by negligence, breach of intellectual property rights, or any liability that cannot be excluded under applicable law.</p>
      `,
    },
    {
      id: 'indemnification',
      title: '10. Indemnification',
      icon: Shield,
      content: `
        <p>You agree to indemnify, defend, and hold harmless CarksonTech Limited, its directors, employees, and agents from and against any claims, damages, losses, liabilities, and expenses (including reasonable legal fees) arising from:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Your breach of these Terms</li>
          <li>Your use of the Site or Services</li>
          <li>Your violation of any law or third-party rights</li>
          <li>Content or materials you provide for use in Services</li>
        </ul>
        <p className="mt-4">We reserve the right to assume exclusive defence of any matter subject to indemnification, at your expense.</p>
      `,
    },
    {
      id: 'termination',
      title: '11. Termination',
      icon: XCircle,
      content: `
        <h3 className="text-lg font-semibold text-carkson-navy mb-3">11.1 Termination by Either Party</h3>
        <p>Either party may terminate a Service Agreement with 30 days' written notice, unless otherwise specified in the Agreement.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">11.2 Termination for Cause</h3>
        <p>We may terminate immediately upon written notice if you:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Materially breach these Terms or the Service Agreement</li>
          <li>Fail to pay undisputed fees within 14 days of notice</li>
          <li>Become insolvent or subject to bankruptcy proceedings</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">11.3 Effect of Termination</h3>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Accrued rights and obligations survive termination</li>
          <li>You remain liable for fees for Services rendered up to termination date</li>
          <li>We will return or destroy your Confidential Information (Section 7)</li>
          <li>Licences granted to you terminate, except for fully paid deliverables</li>
        </ul>
      `,
    },
    {
      id: 'force-majeure',
      title: '12. Force Majeure',
      icon: Globe,
      content: `
        <p>Neither party is liable for failure or delay in performance due to causes beyond reasonable control, including natural disasters, pandemics, war, terrorism, strikes, government actions, internet infrastructure failures, or third-party service outages.</p>
        <p>The affected party shall notify the other promptly and use reasonable efforts to mitigate the impact. If the force majeure event continues for more than 60 days, the non-affected party may terminate the Agreement without liability.</p>
      `,
    },
    {
      id: 'general',
      title: '13. General Provisions',
      icon: FileText,
      content: `
        <h3 className="text-lg font-semibold text-carkson-navy mb-3">13.1 Governing Law and Jurisdiction</h3>
        <p>These Terms are governed by the laws of England and Wales. The courts of England and Wales have exclusive jurisdiction over any disputes arising from these Terms.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">13.2 Entire Agreement</h3>
        <p>These Terms, together with any Service Agreement and our Privacy Policy, constitute the entire agreement between the parties and supersede all prior agreements.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">13.3 Amendment</h3>
        <p>We may modify these Terms at any time. Material changes will be notified via the Site or email. Continued use after changes constitutes acceptance.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">13.4 Severability</h3>
        <p>If any provision is held invalid or unenforceable, the remaining provisions continue in full force and effect.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">13.5 Waiver</h3>
        <p>No waiver of any right under these Terms is effective unless in writing. Failure to enforce a right does not constitute a waiver.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">13.6 Assignment</h3>
        <p>You may not assign these Terms without our prior written consent. We may assign freely to affiliates or in connection with a business transfer.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">13.7 Notices</h3>
        <p>Notices must be in writing and delivered via email (to the address on file) or post (to the registered office). Email notices are deemed received upon sending; post notices upon delivery.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">13.8 No Partnership</h3>
        <p>Nothing in these Terms creates a partnership, joint venture, or agency relationship.</p>
      `,
    },
    {
      id: 'contact',
      title: '14. Contact Information',
      icon: Mail,
      content: `
        <p>For questions about these Terms, please contact us:</p>
        <div className="bg-soft-gray p-6 rounded-card-lg mt-4">
          <dl className="space-y-2 text-body-text">
            <div className="flex gap-4">
              <dt className="font-medium text-carkson-navy min-w-[120px]">Email:</dt>
              <dd><a href="mailto:legal@carksontech.com" className="underline text-carkson-orange hover:text-carkson-orange-hover">legal@carksontech.com</a></dd>
            </div>
            <div className="flex gap-4">
              <dt className="font-medium text-carkson-navy min-w-[120px]">Post:</dt>
              <dd>CarksonTech Limited<br />128 City Road<br />London EC1V 2NX<br />United Kingdom</dd>
            </div>
            <div className="flex gap-4">
              <dt className="font-medium text-carkson-navy min-w-[120px]">Company No:</dt>
              <dd>[12345678] (England and Wales)</dd>
            </div>
            <div className="flex gap-4">
              <dt className="font-medium text-carkson-navy min-w-[120px]">VAT No:</dt>
              <dd>[GB123456789]</dd>
            </div>
          </dl>
        </div>
      `,
    },
  ]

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
          <div className="max-w-3xl animate-slide-up">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-carkson-orange transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Back to Home
            </Link>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-carkson-orange text-sm font-medium mb-6 border border-white/10">
              LEGAL
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white mb-6">
              Terms of Service
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              Please read these terms carefully before using our website and services.
            </p>
            <div className="flex flex-wrap items-center gap-6 mt-6 text-slate-400 text-sm">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" aria-hidden="true" />
                Last updated: {lastUpdated}
              </span>
              <span className="flex items-center gap-1">
                <FileText className="w-4 h-4" aria-hidden="true" />
                Effective: {effectiveDate}
              </span>
              <span className="flex items-center gap-1">
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Version {version}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="section bg-soft-gray">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <nav className="card p-6 lg:p-8" aria-label="Table of contents">
              <h2 className="text-lg font-heading font-semibold text-carkson-navy mb-6">Contents</h2>
              <ul className="grid sm:grid-cols-2 gap-3" role="list">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-center gap-2 text-body-text/80 hover:text-carkson-orange transition-colors link-underline group"
                    >
                      <section.icon className="w-5 h-5 text-carkson-navy/40 group-hover:text-carkson-orange transition-colors" aria-hidden="true" />
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-slate max-w-none">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="animate-fade-in mb-12 pb-12 border-b border-slate-100 last:border-0 last:pb-0 last:mb-0"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-carkson-orange/10 flex items-center justify-center flex-shrink-0">
                      <section.icon className="w-5 h-5 text-carkson-orange" aria-hidden="true" />
                    </div>
                    <h2 className="text-2xl font-heading font-bold text-carkson-navy">{section.title}</h2>
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: section.content }} />
                </section>
              ))}
            </div>

            {/* Contact CTA */}
            <div className="mt-16 pt-8 border-t border-slate-200">
              <div className="card bg-carkson-navy text-white p-8 lg:p-12 text-center">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-4">Questions About These Terms?</h3>
                <p className="text-slate-300 mb-8 max-w-xl mx-auto leading-relaxed">
                  Our legal team is happy to clarify any aspect of these Terms. Contact us for more information.
                </p>
                <a
                  href="mailto:legal@carksontech.com"
                  className="btn-primary inline-flex"
                >
                  Contact Legal
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
