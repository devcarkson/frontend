import { Link } from 'react-router-dom'
import { ArrowLeft, Shield, FileText, Clock, Globe, Lock, User, Database, Send, Mail } from 'lucide-react'

export function PrivacyPolicy() {
  const lastUpdated = '15 November 2024'
  const effectiveDate = '15 November 2024'

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      icon: Shield,
      content: `
        <p>CarksonTech Limited ("we", "our", "us") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <a href="https://carksontech.com" className="underline text-carkson-orange hover:text-carkson-orange-hover">carksontech.com</a> and use our services.</p>
        <p>Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site or use our services.</p>
        <p>We reserve the right to make changes to this Privacy Policy at any time and for any reason. We will alert you about any changes by updating the "Last Updated" date of this Privacy Policy. You are encouraged to periodically review this Privacy Policy to stay informed of updates.</p>
      `,
    },
    {
      id: 'information-collected',
      title: '2. Information We Collect',
      icon: User,
      content: `
        <h3 className="text-lg font-semibold text-carkson-navy mb-3">2.1 Personal Information You Provide</h3>
        <p>We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and services, when you participate in activities on the Site, or when you contact us.</p>
        <p>The personal information that we collect depends on the context of your interactions with us and the Site, the choices you make, and the products and features you use. The personal information we collect may include:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Name and contact information (email address, phone number, company name)</li>
          <li>Business information (job title, department, company size, industry)</li>
          <li>Project details and requirements you share with us</li>
          <li>Communication preferences</li>
          <li>Information provided through contact forms, newsletter signups, or enquiries</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">2.2 Information Automatically Collected</h3>
        <p>When you access the Site, we automatically collect certain information about your device and usage patterns. This information may include:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>IP address and geolocation data (country, city)</li>
          <li>Browser type, version, and language</li>
          <li>Operating system</li>
          <li>Referring URLs and pages visited</li>
          <li>Time spent on pages and interaction data</li>
          <li>Device identifiers</li>
        </ul>
        <p>This information is collected using cookies, web beacons, and similar tracking technologies. See our <a href="#cookies" className="underline text-carkson-orange hover:text-carkson-orange-hover">Cookie Policy</a> section below for details.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">2.3 Information from Third Parties</h3>
        <p>We may receive information about you from third-party sources, such as:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Analytics providers (Google Analytics)</li>
          <li>Social media platforms (LinkedIn, Twitter) when you interact with our content</li>
          <li>Marketing partners and lead generation services</li>
          <li>Publicly available sources</li>
        </ul>
      `,
    },
    {
      id: 'use-of-information',
      title: '3. How We Use Your Information',
      icon: FileText,
      content: `
        <p>We use the information we collect or receive for the following purposes:</p>
        <ul className="list-disc list-inside space-y-3 mt-3">
          <li><strong>To provide and maintain our services:</strong> Responding to enquiries, delivering requested information, and managing client relationships.</li>
          <li><strong>To communicate with you:</strong> Sending administrative information, project updates, marketing communications (with consent), and responding to your requests.</li>
          <li><strong>To improve our website and services:</strong> Analysing usage patterns, fixing bugs, and enhancing user experience.</li>
          <li><strong>For marketing and promotional purposes:</strong> Sending newsletters, event invitations, and relevant content (only with your consent where required).</li>
          <li><strong>For legal and compliance purposes:</strong> Meeting legal obligations, enforcing our terms, and protecting our rights.</li>
          <li><strong>For security and fraud prevention:</strong> Monitoring for suspicious activity and protecting our systems.</li>
        </ul>
        <p className="mt-4">We will not use your personal information for purposes other than those described in this Privacy Policy without your consent.</p>
      `,
    },
    {
      id: 'legal-basis',
      title: '4. Legal Basis for Processing (UK GDPR)',
      icon: Globe,
      content: `
        <p>Under UK data protection law, we process your personal information on the following lawful bases:</p>
        <ul className="list-disc list-inside space-y-3 mt-3">
          <li><strong>Consent:</strong> Where you have given clear consent for specific purposes (e.g., marketing communications, cookies).</li>
          <li><strong>Contractual necessity:</strong> Where processing is necessary to perform a contract with you or take steps at your request before entering a contract.</li>
          <li><strong>Legitimate interests:</strong> Where processing is necessary for our legitimate interests (e.g., improving our services, security, analytics) and does not override your rights.</li>
          <li><strong>Legal obligation:</strong> Where we need to comply with the law (e.g., tax records, regulatory requirements).</li>
        </ul>
        <p className="mt-4">You have the right to object to processing based on legitimate interests. See <a href="#your-rights" className="underline text-carkson-orange hover:text-carkson-orange-hover">Section 8</a> for details.</p>
      `,
    },
    {
      id: 'sharing-information',
      title: '5. Sharing Your Information',
      icon: Send,
      content: `
        <p>We may share your information in the following circumstances:</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3">5.1 Service Providers</h3>
        <p>We share information with third-party vendors and service providers who perform services on our behalf, such as:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Cloud hosting providers (AWS, Vercel)</li>
          <li>Analytics services (Google Analytics)</li>
          <li>Email and communication platforms (SendGrid, Resend)</li>
          <li>CRM and customer support tools</li>
          <li>Payment processors (if applicable)</li>
        </ul>
        <p>These providers are contractually obligated to protect your data and use it only for the purposes we specify.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">5.2 Business Transfers</h3>
        <p>In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the business. We will notify you of any such change in ownership.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">5.3 Legal Requirements</h3>
        <p>We may disclose your information where required by law, regulation, or legal process, or to protect our rights, property, or safety.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">5.4 With Your Consent</h3>
        <p>We may share your information for any other purpose with your explicit consent.</p>
      `,
    },
    {
      id: 'cookies',
      title: '6. Cookies and Tracking Technologies',
      icon: Database,
      content: `
        <p>Our website uses cookies and similar tracking technologies to collect and store information about your interactions with our Site.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3">6.1 Types of Cookies We Use</h3>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li><strong>Essential Cookies:</strong> Required for the Site to function properly (e.g., session management, security). These cannot be disabled.</li>
          <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our Site (e.g., Google Analytics). These require your consent.</li>
          <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements and track campaign effectiveness. These require your consent.</li>
          <li><strong>Functional Cookies:</strong> Enable enhanced functionality and personalisation (e.g., remembering preferences).</li>
        </ul>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">6.2 Cookie Consent</h3>
        <p>We use a cookie consent banner that allows you to accept or reject non-essential cookies. You can change your preferences at any time by clicking the "Cookie Settings" link in the footer.</p>

        <h3 className="text-lg font-semibold text-carkson-navy mb-3 mt-6">6.3 Managing Cookies</h3>
        <p>You can control cookies through your browser settings. Note that disabling essential cookies may affect Site functionality.</p>
      `,
    },
    {
      id: 'data-security',
      title: '7. Data Security',
      icon: Lock,
      content: `
        <p>We implement appropriate technical and organisational security measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. These measures include:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Encryption of data in transit (TLS 1.2+) and at rest (AES-256)</li>
          <li>Access controls and authentication mechanisms</li>
          <li>Regular security assessments and vulnerability scanning</li>
          <li>Employee training on data protection</li>
          <li>Incident response procedures</li>
        </ul>
        <p className="mt-4">However, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security, but we are committed to protecting your data.</p>
      `,
    },
    {
      id: 'your-rights',
      title: '8. Your Rights',
      icon: User,
      content: `
        <p>Under UK GDPR, you have the following rights regarding your personal information:</p>
        <ul className="list-disc list-inside space-y-3 mt-3">
          <li><strong>Right to Access:</strong> Request a copy of the personal data we hold about you.</li>
          <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete data.</li>
          <li><strong>Right to Erasure ("Right to be Forgotten"):</strong> Request deletion of your data in certain circumstances.</li>
          <li><strong>Right to Restrict Processing:</strong> Request limitation of processing in certain circumstances.</li>
          <li><strong>Right to Data Portability:</strong> Receive your data in a structured, commonly used format.</li>
          <li><strong>Right to Object:</strong> Object to processing based on legitimate interests or for direct marketing.</li>
          <li><strong>Rights related to Automated Decision Making:</strong> Not be subject to decisions based solely on automated processing.</li>
          <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent.</li>
        </ul>
        <p className="mt-4">To exercise any of these rights, please contact us at <a href="mailto:privacy@carksontech.com" className="underline text-carkson-orange hover:text-carkson-orange-hover">privacy@carksontech.com</a>. We will respond within one month (or two months for complex requests) as required by law.</p>
      `,
    },
    {
      id: 'data-retention',
      title: '9. Data Retention',
      icon: Clock,
      content: `
        <p>We retain your personal information only for as long as necessary to fulfil the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li><strong>Enquiry data:</strong> Retained for 3 years after last contact</li>
          <li><strong>Client project data:</strong> Retained for 7 years after project completion (contractual/legal requirements)</li>
          <li><strong>Marketing data:</strong> Retained until you unsubscribe or 2 years after last engagement</li>
          <li><strong>Analytics data:</strong> Retained for 26 months (Google Analytics default)</li>
          <li><strong>Server logs:</strong> Retained for 12 months</li>
        </ul>
        <p className="mt-4">When data is no longer needed, we securely delete or anonymise it.</p>
      `,
    },
    {
      id: 'international-transfers',
      title: '10. International Data Transfers',
      icon: Globe,
      content: `
        <p>Our services are hosted in the United Kingdom and European Economic Area (EEA). Some of our service providers may be located outside the UK/EEA (e.g., AWS in US regions).</p>
        <p>Where we transfer data internationally, we ensure appropriate safeguards are in place, such as:</p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>UK International Data Transfer Agreement (IDTA) / EU Standard Contractual Clauses</li>
          <li>Adequacy decisions (where applicable)</li>
          <li>Binding Corporate Rules (for group transfers)</li>
        </ul>
      `,
    },
    {
      id: 'childrens-privacy',
      title: '11. Children\'s Privacy',
      icon: User,
      content: `
        <p>Our services are not directed to children under 16. We do not knowingly collect personal information from children under 16. If you believe we have collected information from a child under 16, please contact us at <a href="mailto:privacy@carksontech.com" className="underline text-carkson-orange hover:text-carkson-orange-hover">privacy@carksontech.com</a> and we will take steps to delete such information.</p>
      `,
    },
    {
      id: 'changes',
      title: '12. Changes to This Policy',
      icon: FileText,
      content: `
        <p>We may update this Privacy Policy from time to time. The updated version will be indicated by an updated "Last Updated" date at the top of this page. If we make material changes, we will notify you through the Site or by email (where we have your contact information).</p>
        <p>We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.</p>
      `,
    },
    {
      id: 'contact',
      title: '13. Contact Us',
      icon: Mail,
      content: `
        <p>If you have any questions, comments, or concerns about this Privacy Policy or our data practices, please contact our Data Protection Officer:</p>
        <div className="bg-soft-gray p-6 rounded-card-lg mt-4">
          <dl className="space-y-2 text-body-text">
            <div className="flex gap-4">
              <dt className="font-medium text-carkson-navy min-w-[120px]">Email:</dt>
              <dd><a href="mailto:privacy@carksontech.com" className="underline text-carkson-orange hover:text-carkson-orange-hover">privacy@carksontech.com</a></dd>
            </div>
            <div className="flex gap-4">
              <dt className="font-medium text-carkson-navy min-w-[120px]">Post:</dt>
              <dd>Data Protection Officer<br />CarksonTech Limited<br />128 City Road<br />London EC1V 2NX<br />United Kingdom</dd>
            </div>
            <div className="flex gap-4">
              <dt className="font-medium text-carkson-navy min-w-[120px]">Phone:</dt>
              <dd><a href="tel:+442079460123" className="underline text-carkson-orange hover:text-carkson-orange-hover">+44 20 7946 0123</a></dd>
            </div>
          </dl>
        </div>
        <p className="mt-4">You also have the right to lodge a complaint with the Information Commissioner's Office (ICO), the UK supervisory authority for data protection: <a href="https://ico.org.uk" className="underline text-carkson-orange hover:text-carkson-orange-hover" target="_blank" rel="noopener noreferrer">ico.org.uk</a></p>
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
              Privacy Policy
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              Your privacy matters to us. This policy explains how we collect, use, and protect your personal information.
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

      {/* Policy Content */}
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
                <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-4">Questions About Your Data?</h3>
                <p className="text-slate-300 mb-8 max-w-xl mx-auto leading-relaxed">
                  Our Data Protection Officer is here to help. Contact us for any privacy-related requests or concerns.
                </p>
                <a
                  href="mailto:privacy@carksontech.com"
                  className="btn-primary inline-flex"
                >
                  Contact DPO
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
