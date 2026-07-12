import Link from 'next/link';
import { FileText, ArrowRight, Mail } from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { APP_NAME } from '@/lib/constants';

const LAST_UPDATED = 'January 15, 2025';

const SECTIONS = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: `These Terms of Service ("Terms") constitute a legally binding agreement between you (individually or the organization you represent) ("Customer," "you," or "your") and ${APP_NAME}, Inc. ("${APP_NAME}," "we," "us," or "our") governing your access to and use of the ${APP_NAME} enterprise asset management platform and related services (collectively, the "Services").

By clicking "I Agree," creating an account, or accessing the Services, you confirm that: (a) you have read and understood these Terms; (b) you have the authority to bind the organization you represent; and (c) you agree to be bound by these Terms and our Privacy Policy.

If you do not agree, do not access or use the Services.`,
  },
  {
    id: 'description',
    title: '2. Description of Services',
    content: `${APP_NAME} provides a cloud-based enterprise asset management platform that includes:

- Asset registry and lifecycle management
- QR code generation and mobile scanning
- Issue tracking and work order management  
- Predictive maintenance and AI-driven health scoring
- Analytics dashboards and reporting
- SLA compliance monitoring and audit trails
- REST API and webhook integrations
- Mobile applications for iOS and Android

The specific features available to you depend on your subscription plan. ${APP_NAME} reserves the right to modify, add, or remove features at any time with reasonable notice.`,
  },
  {
    id: 'accounts',
    title: '3. Accounts & Registration',
    content: `**Account Creation:** To use the Services, you must create an account by providing accurate, complete, and current information. You agree to keep your account information updated.

**Account Security:** You are responsible for maintaining the confidentiality of your credentials and for all activity that occurs under your account. You must immediately notify ${APP_NAME} at security@assetflow.io if you suspect any unauthorized use of your account.

**Age Requirement:** You must be at least 18 years old and capable of entering into binding contracts to create an account.

**One Account Per Organization:** Unless expressly permitted in your subscription plan, each organization may maintain one primary account. Sub-accounts for individual users are managed under the organization's primary account.

**Account Suspension:** ${APP_NAME} reserves the right to suspend or terminate accounts that violate these Terms, engage in fraudulent activity, or pose security risks to other users.`,
  },
  {
    id: 'subscriptions',
    title: '4. Subscriptions & Billing',
    content: `**Subscription Plans:** ${APP_NAME} offers Starter, Professional, and Enterprise subscription plans. Features, user limits, and pricing vary by plan. Current pricing is available at assetflow.io/pricing.

**Billing Cycle:** Subscriptions are billed monthly or annually, depending on your selected plan. Annual plans are billed in a single upfront payment. All prices are in USD unless otherwise stated.

**Automatic Renewal:** Subscriptions renew automatically at the end of each billing period unless you cancel before the renewal date. We will send a reminder email 14 days before renewal.

**Price Changes:** We reserve the right to change subscription prices. We will provide at least 30 days' advance notice of any price increases. Your continued use after the effective date constitutes acceptance of the new pricing.

**Payment:** You authorize ${APP_NAME} to charge your designated payment method for all fees. If payment fails, we will retry for up to 7 days before suspending your account.

**Refunds:** Monthly subscriptions are non-refundable. Annual subscriptions are refundable on a prorated basis within 30 days of purchase. Enterprise contracts follow the refund terms specified in the applicable Order Form.

**Taxes:** Prices exclude applicable sales taxes, VAT, GST, or other taxes, which are your responsibility unless ${APP_NAME} is legally required to collect them.`,
  },
  {
    id: 'acceptable-use',
    title: '5. Acceptable Use Policy',
    content: `You agree not to use the Services to:

**Prohibited Activities:** (a) violate any applicable law or regulation; (b) infringe or misappropriate the intellectual property rights of others; (c) transmit malware, viruses, or malicious code; (d) engage in unauthorized access to systems, accounts, or data; (e) conduct denial-of-service attacks or automated scraping without written permission; (f) impersonate any person or entity; (g) upload content that is defamatory, obscene, or harassing; (h) use the Services to store or process Protected Health Information (PHI) unless ${APP_NAME} has provided a signed HIPAA Business Associate Agreement.

**API Abuse:** You may not use the API in ways that would disrupt the Services for other users or exceed the rate limits specified for your plan.

**Consequences:** Violation of this policy may result in immediate suspension or termination of your account without refund. ${APP_NAME} reserves the right to report illegal activity to appropriate authorities.`,
  },
  {
    id: 'intellectual-property',
    title: '6. Intellectual Property',
    content: `**Our IP:** ${APP_NAME} retains all intellectual property rights in the Services, including software, algorithms, user interface designs, documentation, trademarks, and branding. These Terms grant you a limited, non-exclusive, non-transferable license to use the Services during your subscription term.

**Your Data:** You retain all ownership rights to the data you upload to the Services ("Customer Data"). By using the Services, you grant ${APP_NAME} a limited, non-exclusive license to access and process your Customer Data solely to provide the Services to you.

**Feedback:** Any feedback, suggestions, or ideas you provide about the Services may be used by ${APP_NAME} without restriction or compensation.

**Restrictions:** You may not: (a) copy, modify, or create derivative works of the Services; (b) reverse engineer or decompile any part of the Services; (c) resell or sublicense the Services to third parties without written permission; (d) remove any proprietary notices or labels.`,
  },
  {
    id: 'confidentiality',
    title: '7. Confidentiality',
    content: `Each party may receive confidential information from the other. "Confidential Information" means non-public information designated as confidential or that reasonably should be understood to be confidential.

Each party agrees to: (a) hold the other's Confidential Information in strict confidence; (b) not disclose it to third parties without prior written consent; (c) use it only for the purposes of performing obligations under these Terms; and (d) protect it with at least the same degree of care used to protect its own confidential information (and no less than reasonable care).

These obligations do not apply to information that: (a) is or becomes publicly known through no breach of these Terms; (b) was rightfully known before disclosure; (c) is independently developed without use of the other party's Confidential Information; or (d) is required to be disclosed by law or court order.`,
  },
  {
    id: 'warranties',
    title: '8. Warranties & Disclaimers',
    content: `**${APP_NAME} Warranties:** ${APP_NAME} warrants that: (a) the Services will perform materially in accordance with the documentation; (b) ${APP_NAME} has the right to grant the licenses provided herein; (c) the Services do not infringe third-party intellectual property rights.

**Disclaimer:** EXCEPT AS EXPRESSLY SET FORTH HEREIN, THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND. ${APP_NAME.toUpperCase()} EXPRESSLY DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. ${APP_NAME.toUpperCase()} DOES NOT WARRANT THAT THE SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.

**Uptime:** ${APP_NAME} targets 99.9% monthly uptime, detailed in our Service Level Agreement available at assetflow.io/sla.`,
  },
  {
    id: 'liability',
    title: '9. Limitation of Liability',
    content: `TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW:

**Cap on Liability:** ${APP_NAME.toUpperCase()}'S TOTAL AGGREGATE LIABILITY TO YOU FOR ALL CLAIMS ARISING OUT OF OR RELATED TO THESE TERMS OR THE SERVICES SHALL NOT EXCEED THE FEES PAID OR PAYABLE BY YOU TO ${APP_NAME.toUpperCase()} IN THE 12 MONTHS PRECEDING THE CLAIM.

**Exclusion of Consequential Damages:** IN NO EVENT SHALL EITHER PARTY BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, PUNITIVE, OR CONSEQUENTIAL DAMAGES, INCLUDING LOSS OF PROFITS, REVENUE, DATA, GOODWILL, OR BUSINESS INTERRUPTION, REGARDLESS OF THE THEORY OF LIABILITY AND EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

**Exceptions:** The liability cap does not apply to: (a) either party's indemnification obligations; (b) your payment obligations; (c) damages arising from your violation of ${APP_NAME}'s intellectual property rights; or (d) damages caused by willful misconduct or fraud.`,
  },
  {
    id: 'indemnification',
    title: '10. Indemnification',
    content: `**Customer Indemnification:** You agree to indemnify, defend, and hold harmless ${APP_NAME} and its officers, directors, employees, and agents from and against any claims, damages, losses, and expenses (including reasonable attorneys' fees) arising out of or relating to: (a) your use of the Services in violation of these Terms; (b) your Customer Data; (c) your violation of any applicable law or third-party rights.

**${APP_NAME} Indemnification:** ${APP_NAME} agrees to indemnify you against third-party claims alleging that the Services infringe any U.S. patent, copyright, or trademark, subject to you: (a) promptly notifying ${APP_NAME} in writing; (b) granting ${APP_NAME} control of the defense; and (c) cooperating with ${APP_NAME}'s reasonable requests.`,
  },
  {
    id: 'termination',
    title: '11. Termination',
    content: `**By You:** You may cancel your subscription at any time from your account settings or by contacting support. Cancellation takes effect at the end of your current billing period.

**By ${APP_NAME}:** We may suspend or terminate your account immediately if: (a) you materially breach these Terms and fail to cure within 10 days of notice; (b) you fail to pay fees and do not cure within 7 days of notice; (c) you engage in illegal activity or pose a security threat.

**Effect of Termination:** Upon termination, your right to access the Services ceases. You may export your Customer Data within 90 days of termination, after which it will be permanently deleted. Termination does not relieve you of payment obligations for the current billing period.

**Survival:** Sections on intellectual property, confidentiality, warranties, limitation of liability, indemnification, and governing law survive termination.`,
  },
  {
    id: 'dispute-resolution',
    title: '12. Dispute Resolution & Governing Law',
    content: `**Governing Law:** These Terms are governed by the laws of the State of California, USA, without regard to conflict of law principles.

**Informal Resolution:** Before filing any formal proceeding, parties agree to attempt good-faith resolution for at least 30 days following written notice of the dispute.

**Arbitration:** Any dispute not resolved informally shall be settled by binding arbitration administered by the American Arbitration Association (AAA) under its Commercial Arbitration Rules. Arbitration shall take place in San Francisco, California. The arbitrator's award shall be final and binding.

**Class Action Waiver:** Both parties waive the right to participate in class action lawsuits or class-wide arbitrations.

**Exceptions:** Either party may seek injunctive or other equitable relief in any court of competent jurisdiction to prevent immediate harm pending arbitration.`,
  },
  {
    id: 'general',
    title: '13. General Provisions',
    content: `**Entire Agreement:** These Terms, together with the Privacy Policy and any applicable Order Form, constitute the entire agreement between the parties regarding the Services.

**Amendments:** ${APP_NAME} may update these Terms at any time by posting the revised version at assetflow.io/terms. We will provide 30 days' advance notice of material changes via email.

**Severability:** If any provision is found unenforceable, the remaining provisions remain in full force.

**Waiver:** Failure to enforce any provision shall not be deemed a waiver of future enforcement.

**Assignment:** You may not assign your rights or obligations under these Terms without ${APP_NAME}'s prior written consent. ${APP_NAME} may assign these Terms in connection with a merger, acquisition, or sale of assets.

**Force Majeure:** Neither party is liable for delays caused by circumstances beyond their reasonable control.

**Contact:** For questions about these Terms, contact us at legal@assetflow.io.`,
  },
];

export const metadata = {
  title: `Terms of Service — ${APP_NAME}`,
  description: `Read ${APP_NAME}'s Terms of Service governing your use of the enterprise asset management platform.`,
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
            <FileText className="w-4 h-4" />
            Legal
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">Terms of Service</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Last updated: <span className="font-medium text-slate-700 dark:text-slate-200">{LAST_UPDATED}</span>
            {' · '}
            Effective: <span className="font-medium text-slate-700 dark:text-slate-200">February 1, 2025</span>
          </p>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Please read these Terms carefully before using {APP_NAME}. They govern your access to and use of our platform and services.
          </p>

          {/* Key points summary */}
          <div className="mt-6 p-5 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800">
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-200 mb-2">Key Points Summary</p>
            <ul className="space-y-1 text-sm text-amber-700 dark:text-amber-300">
              <li>• Your data belongs to you — we never sell it</li>
              <li>• 14-day free trial with no credit card required</li>
              <li>• Cancel anytime; annual plans are prorated within 30 days</li>
              <li>• Disputes resolved by binding arbitration in California</li>
            </ul>
            <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">This summary is for convenience only. The full Terms below are legally binding.</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Table of Contents */}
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

            {/* Terms text */}
            <div className="lg:col-span-3 space-y-10">
              {SECTIONS.map(section => (
                <div key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                    {section.title}
                  </h2>
                  <div className="space-y-4">
                    {section.content.split('\n\n').map((para, i) => {
                      if (para.startsWith('**') && para.includes(':**')) {
                        const colonIndex = para.indexOf(':**');
                        const bold = para.slice(2, colonIndex);
                        const rest = para.slice(colonIndex + 3).trim();
                        return (
                          <p key={i} className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            <span className="font-semibold text-slate-800 dark:text-slate-100">{bold}:</span>{' '}{rest}
                          </p>
                        );
                      }
                      if (para.includes('\n-')) {
                        const lines = para.split('\n');
                        return (
                          <div key={i} className="space-y-1">
                            {lines.map((line, j) => {
                              if (line.startsWith('-')) {
                                return (
                                  <p key={j} className="text-sm text-slate-600 dark:text-slate-300 pl-4 leading-relaxed">
                                    {line}
                                  </p>
                                );
                              }
                              return line ? (
                                <p key={j} className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{line}</p>
                              ) : null;
                            })}
                          </div>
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
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Questions about these Terms?</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                  Our legal team is happy to clarify any provisions.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="mailto:legal@assetflow.io"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white gradient-brand shadow-brand"
                  >
                    <Mail className="w-4 h-4" />
                    Email Legal Team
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
