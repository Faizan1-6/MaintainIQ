'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, HelpCircle, ArrowRight, Zap, X } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { APP_NAME } from '@/lib/constants';

const FAQ_DATA = [
  {
    category: 'General',
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-200 dark:border-blue-800',
    items: [
      {
        q: `What is ${APP_NAME}?`,
        a: `${APP_NAME} is an enterprise asset management SaaS platform that helps operations and facilities teams track, maintain, and optimize their physical assets. It includes tools for asset registry, QR code management, issue tracking, predictive maintenance, analytics, and SLA compliance — all in one platform.`,
      },
      {
        q: 'Who is AssetFlow built for?',
        a: 'AssetFlow is purpose-built for operations managers, facilities directors, maintenance supervisors, and field technicians across manufacturing, hospitality, healthcare, education, and commercial real estate. Our customers range from single-site SMBs to large multi-site enterprises with thousands of assets.',
      },
      {
        q: 'How quickly can I get started?',
        a: "Most customers are up and running within a single day. Our onboarding wizard guides you through setting up your first site, importing assets (via CSV or our API), and inviting your team. No implementation consultant required.",
      },
      {
        q: 'Does AssetFlow have a mobile app?',
        a: 'Yes. AssetFlow has native iOS and Android apps. Field technicians can scan QR codes, log work orders, view asset history, and report issues directly from their phone — including offline mode that syncs when reconnected.',
      },
    ],
  },
  {
    category: 'Pricing',
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    items: [
      {
        q: 'Is there a free trial?',
        a: 'Yes. All Starter and Professional plans include a 14-day free trial with full feature access. No credit card is required to start your trial.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards (Visa, Mastercard, Amex) and ACH bank transfers for annual plans. Enterprise customers can be invoiced quarterly or annually. All payments are processed securely through Stripe.',
      },
      {
        q: 'Can I switch plans mid-cycle?',
        a: "Upgrades take effect immediately and you'll be charged the prorated difference. Downgrades are applied at your next billing cycle renewal. You'll never lose access to your data when switching plans.",
      },
      {
        q: 'Do you offer discounts for nonprofits or education?',
        a: 'Yes. We offer 30% discounts for registered nonprofits, educational institutions, and government agencies. Contact our sales team with proof of eligibility to apply the discount to your account.',
      },
      {
        q: 'What happens to my data if I cancel?',
        a: "You can export all your data (assets, issues, work orders, audit logs) at any time before or after cancellation. We retain your data for 90 days after cancellation in case you want to return. After that, it's permanently deleted.",
      },
    ],
  },
  {
    category: 'Technical',
    color: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
    border: 'border-violet-200 dark:border-violet-800',
    items: [
      {
        q: 'What integrations does AssetFlow support?',
        a: 'AssetFlow integrates natively with Slack, Microsoft Teams, Jira, ServiceNow, Salesforce, BambooHR, and over 5,000 apps via Zapier. We also provide a full REST API and webhook system for custom integrations.',
      },
      {
        q: 'Can I import my existing asset data?',
        a: 'Yes. You can bulk import assets via CSV using our template, or migrate programmatically via API. Our team also offers free data migration assistance for Professional and Enterprise plans.',
      },
      {
        q: 'What is the API rate limit?',
        a: 'Starter plans: 1,000 API requests/hour. Professional: 10,000/hour. Enterprise: Custom limits. All plans include webhook support with no additional charges for webhook deliveries.',
      },
      {
        q: 'Does AssetFlow support multi-site operations?',
        a: 'Yes. Professional and Enterprise plans support multiple locations, each with their own asset registries, teams, and reporting. You can view consolidated dashboards across all sites from a single account.',
      },
    ],
  },
  {
    category: 'Security',
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    border: 'border-amber-200 dark:border-amber-800',
    items: [
      {
        q: 'Is AssetFlow SOC2 certified?',
        a: 'Yes. AssetFlow is SOC2 Type II certified. Our annual audit covers security, availability, and confidentiality. You can request a copy of our SOC2 report through our enterprise sales team under NDA.',
      },
      {
        q: 'How is my data encrypted?',
        a: 'All data is encrypted at rest using AES-256 and in transit using TLS 1.3. Database backups are encrypted separately. Encryption keys are managed via AWS KMS with automatic key rotation.',
      },
      {
        q: 'Do you support SSO / SAML?',
        a: 'SSO via SAML 2.0 and OIDC is available on Enterprise plans. We support Okta, Azure AD, Google Workspace, OneLogin, and any other SAML 2.0-compliant identity provider.',
      },
      {
        q: 'Where is my data stored?',
        a: "By default, data is stored in AWS us-east-1 (Virginia, USA). Enterprise customers can request EU data residency (eu-west-1, Ireland) or APAC residency (ap-southeast-1, Singapore) at no extra cost.",
      },
    ],
  },
];

export default function FAQPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...FAQ_DATA.map(d => d.category)];

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return FAQ_DATA.map(group => ({
      ...group,
      items: group.items.filter(item => {
        const matchesSearch = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
        const matchesCat = activeCategory === 'All' || group.category === activeCategory;
        return matchesSearch && matchesCat;
      }),
    })).filter(group => group.items.length > 0);
  }, [search, activeCategory]);

  const totalResults = filtered.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" />
            Frequently Asked Questions
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
            How can we{' '}
            <span className="text-gradient">help you?</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto">
            Browse answers to common questions about {APP_NAME}. Can't find what you're looking for?{' '}
            <Link href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">Contact us</Link>.
          </p>

          {/* Search */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search questions... e.g. 'pricing', 'API', 'data export'"
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-blue-400 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat
                  ? 'gradient-brand text-white shadow-brand'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
          {search && (
            <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">
              {totalResults} result{totalResults !== 1 ? 's' : ''} for &ldquo;<span className="font-medium text-slate-700 dark:text-slate-200">{search}</span>&rdquo;
            </p>
          )}
        </div>
      </section>

      {/* FAQ Accordions */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                <Search className="w-7 h-7 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">No results found</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                We couldn't find any FAQs matching "{search}". Try a different search term or contact us directly.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white gradient-brand shadow-brand">
                Contact Support <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            filtered.map(group => (
              <div key={group.category}>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${group.bg} border ${group.border} mb-5`}>
                  <span className={`text-sm font-bold ${group.color}`}>{group.category}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-md ${group.bg} ${group.color} font-semibold`}>{group.items.length}</span>
                </div>

                <Accordion type="single" collapsible className="space-y-2">
                  {group.items.map((item, i) => (
                    <AccordionItem
                      key={i}
                      value={`${group.category}-${i}`}
                      className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden data-[state=open]:border-blue-300 dark:data-[state=open]:border-blue-700 transition-colors"
                    >
                      <AccordionTrigger className="px-6 py-4 text-left text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 hover:no-underline [&>svg]:text-slate-400 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 pt-1 bg-white dark:bg-slate-900 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                        <div className="pt-3">{item.a}</div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Still Need Help CTA */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-2xl p-10 text-center bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/10 border-blue-200/60 dark:border-blue-800/60">
            <div className="w-14 h-14 rounded-2xl gradient-brand shadow-brand flex items-center justify-center mx-auto mb-5">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Still have questions?</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
              Our support team is standing by. We typically reply within 2 business hours.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all">
                Contact Support <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
