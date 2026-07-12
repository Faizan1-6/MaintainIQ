import Link from 'next/link';
import { Shield, ArrowRight, Mail } from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { APP_NAME } from '@/lib/constants';

const LAST_UPDATED = 'January 15, 2025';

const SECTIONS = [
  {
    id: 'introduction',
    title: '1. Introduction',
    content: `This Privacy Policy describes how ${APP_NAME}, Inc. ("${APP_NAME}," "we," "us," or "our") collects, uses, shares, and protects personal information when you use our website at assetflow.io and our enterprise asset management platform (collectively, the "Services").

By accessing or using the Services, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy. If you do not agree, please do not use our Services.`,
  },
  {
    id: 'information-we-collect',
    title: '2. Information We Collect',
    content: `We collect the following categories of personal information:

**Account Information:** When you create an account, we collect your name, email address, company name, job title, and password (stored as a salted hash).

**Usage Data:** We automatically collect information about how you interact with the Services, including pages visited, features used, time spent, click patterns, and error logs.

**Device & Technical Data:** IP address, browser type and version, operating system, device identifiers, and time zone settings.

**Asset & Operational Data:** Information you upload about physical assets, maintenance records, work orders, issue reports, and inspection logs. This data belongs to you.

**Payment Information:** We collect billing name, address, and the last four digits of your payment card. Full card numbers are handled exclusively by Stripe, Inc. and are never stored on our servers.

**Communications:** When you contact our support team, we retain records of your communications, including email content and chat transcripts.

**Cookies & Tracking Technologies:** We use cookies, web beacons, and similar technologies to authenticate sessions, remember preferences, measure performance, and analyze usage. See Section 8 for details.`,
  },
  {
    id: 'how-we-use',
    title: '3. How We Use Your Information',
    content: `We use your personal information for the following purposes:

**Service Delivery:** To create and manage your account, provide access to the platform, process payments, and deliver customer support.

**Product Improvement:** To analyze usage patterns, diagnose technical issues, conduct research, and improve the functionality and performance of the Services.

**Communications:** To send transactional emails (account verification, password reset, billing receipts), product updates, and — where you've opted in — marketing communications.

**Security & Fraud Prevention:** To detect and prevent unauthorized access, abuse, and fraudulent activity on the platform.

**Legal Compliance:** To comply with applicable laws, regulations, court orders, and lawful requests from government authorities.

**Business Operations:** For internal analytics, financial reporting, and operational planning (using aggregated and anonymized data).`,
  },
  {
    id: 'data-sharing',
    title: '4. How We Share Your Information',
    content: `We do not sell your personal information. We share it only in the following limited circumstances:

**Service Providers:** We share data with vetted third-party vendors who help us operate the platform, including cloud hosting (AWS), payment processing (Stripe), email delivery (SendGrid), error monitoring (Sentry), and customer support software (Intercom). All vendors are bound by data processing agreements.

**Business Transfers:** If ${APP_NAME} is involved in a merger, acquisition, asset sale, or similar transaction, your information may be transferred as part of that transaction. We will notify you via email and a prominent notice on our website before data is transferred and becomes subject to a different privacy policy.

**Legal Requirements:** We may disclose your information if required by law, subpoena, court order, or other governmental request, or when we believe in good faith that disclosure is necessary to protect the rights or safety of ${APP_NAME}, our users, or the public.

**With Your Consent:** We may share your information for any other purpose with your explicit consent.`,
  },
  {
    id: 'data-retention',
    title: '5. Data Retention',
    content: `We retain your personal information for as long as your account is active or as needed to provide the Services.

**Account Data:** Retained for the duration of your account and for 90 days following cancellation, after which it is permanently deleted.

**Usage Logs:** Aggregated usage analytics are retained for 24 months. Raw server logs are retained for 90 days.

**Payment Records:** Billing records are retained for 7 years to comply with tax and accounting regulations.

**Support Records:** Customer support communications are retained for 3 years.

You may request deletion of your personal information at any time (see Section 7 — Your Rights). Note that we may need to retain certain information for legal compliance or legitimate business purposes.`,
  },
  {
    id: 'data-security',
    title: '6. Data Security',
    content: `We implement industry-standard security measures to protect your information:

**Encryption:** All data is encrypted at rest using AES-256 and in transit using TLS 1.3. Database backups are encrypted separately with keys managed via AWS KMS.

**Access Controls:** Access to production systems is restricted to authorized personnel using multi-factor authentication and principle of least privilege.

**Certifications:** ${APP_NAME} is SOC2 Type II certified. Our infrastructure is audited annually by an independent third-party auditor.

**Monitoring:** We maintain 24/7 security monitoring, intrusion detection, and automated alerting for anomalous behavior.

**Vulnerability Management:** We conduct regular penetration testing and participate in a responsible disclosure program.

While we take these measures seriously, no security system is impenetrable. In the event of a data breach that affects your rights or freedoms, we will notify affected users and relevant supervisory authorities as required by applicable law.`,
  },
  {
    id: 'your-rights',
    title: '7. Your Rights',
    content: `Depending on your jurisdiction, you may have the following rights regarding your personal information:

**Access:** Request a copy of the personal information we hold about you.

**Correction:** Request that we correct inaccurate or incomplete information.

**Deletion:** Request that we delete your personal information, subject to certain legal exceptions.

**Portability:** Receive your data in a machine-readable format (JSON or CSV) that you can transfer to another service.

**Restriction:** Request that we restrict processing of your data in certain circumstances.

**Objection:** Object to our processing of your data where we rely on legitimate interests as our legal basis.

**Withdraw Consent:** Where processing is based on consent, you can withdraw it at any time without affecting the lawfulness of prior processing.

**California Residents (CCPA):** In addition to the above, California residents have the right to know what personal information is sold or disclosed and to whom, and to opt out of the sale of personal information. ${APP_NAME} does not sell personal information.

To exercise any of these rights, please contact us at privacy@assetflow.io or through your account settings. We will respond within 30 days.`,
  },
  {
    id: 'cookies',
    title: '8. Cookies & Tracking',
    content: `We use cookies and similar tracking technologies. You can control cookies through your browser settings, though disabling certain cookies may affect functionality.

**Strictly Necessary Cookies:** Required for authentication, session management, and core platform features. Cannot be disabled.

**Performance Cookies:** Help us understand how users interact with the platform (e.g., Mixpanel, Google Analytics). You can opt out via your account preferences.

**Functional Cookies:** Remember your preferences such as language, timezone, and display settings.

**Marketing Cookies:** Used only on our marketing website (not inside the platform) to measure advertising effectiveness. Controlled via our cookie consent banner.`,
  },
  {
    id: 'international',
    title: '9. International Data Transfers',
    content: `${APP_NAME} is headquartered in the United States. If you are accessing the Services from outside the United States, your data may be transferred to and processed in the United States or other countries.

For transfers of personal data from the European Economic Area (EEA), United Kingdom, or Switzerland to the United States, we rely on Standard Contractual Clauses (SCCs) approved by the European Commission as the legal basis for such transfers.

Enterprise customers can request EU or APAC data residency to keep data within their preferred region.`,
  },
  {
    id: 'children',
    title: '10. Children\'s Privacy',
    content: `The Services are not directed to children under 16 years of age. We do not knowingly collect personal information from children. If you believe a child under 16 has provided us with personal information, please contact us at privacy@assetflow.io and we will delete such information promptly.`,
  },
  {
    id: 'changes',
    title: '11. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. When we make material changes, we will notify you by email (to the address associated with your account) and by posting a notice on our website at least 30 days before the changes take effect.

Your continued use of the Services after the effective date of the revised policy constitutes acceptance of the changes. If you do not agree with any changes, you must stop using the Services and may request deletion of your account.`,
  },
  {
    id: 'contact',
    title: '12. Contact Us',
    content: `If you have questions, concerns, or requests relating to this Privacy Policy or our data practices, please contact us:

${APP_NAME}, Inc.
Attn: Privacy Team
548 Market Street, Suite 29291
San Francisco, CA 94104
United States

Email: privacy@assetflow.io
Phone: +1 (415) 555-0182

EU Representative (GDPR Article 27):
${APP_NAME} EMEA Ltd.
20 Water Lane, London EC2Y 9AR, United Kingdom
Email: eu-privacy@assetflow.io

We will respond to all privacy-related inquiries within 30 days.`,
  },
];

export const metadata = {
  title: `Privacy Policy — ${APP_NAME}`,
  description: `Read ${APP_NAME}'s Privacy Policy to understand how we collect, use, and protect your personal information.`,
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Legal
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">Privacy Policy</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Last updated: <span className="font-medium text-slate-700 dark:text-slate-200">{LAST_UPDATED}</span>
            {' · '}
            Effective: <span className="font-medium text-slate-700 dark:text-slate-200">February 1, 2025</span>
          </p>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            At {APP_NAME}, your privacy is fundamental to how we build our product. This policy explains what data we collect, why we collect it, and how you can control it.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Table of Contents (sticky) */}
            <div className="hidden lg:block">
              <div className="sticky top-24 space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Contents</p>
                {SECTIONS.map(s => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-xs text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 py-1 hover:pl-1 transition-all leading-relaxed"
                  >
                    {s.title}
                  </a>
                ))}
              </div>
            </div>

            {/* Policy text */}
            <div className="lg:col-span-3 space-y-10">
              {SECTIONS.map(section => (
                <div key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                    {section.title}
                  </h2>
                  <div className="space-y-4">
                    {section.content.split('\n\n').map((para, i) => {
                      if (para.startsWith('**') && para.includes(':**')) {
                        const [bold, ...rest] = para.split(':** ');
                        return (
                          <p key={i} className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            <span className="font-semibold text-slate-800 dark:text-slate-100">
                              {bold.replace(/\*\*/g, '')}:
                            </span>{' '}
                            {rest.join('')}
                          </p>
                        );
                      }
                      return (
                        <p key={i} className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                          {para}
                        </p>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Contact CTA */}
              <div className="glass-card rounded-2xl p-6 mt-12 bg-blue-50/50 dark:bg-blue-900/10 border-blue-200/60 dark:border-blue-800/60">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Questions about your privacy?</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                  Our privacy team is happy to help clarify anything in this policy.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="mailto:privacy@assetflow.io"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white gradient-brand shadow-brand"
                  >
                    <Mail className="w-4 h-4" />
                    Email Privacy Team
                  </a>
                  <Link href="/contact" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-colors">
                    Contact Us <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
