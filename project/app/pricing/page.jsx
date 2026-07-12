'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Check, X, ArrowRight, Zap, ChevronDown, HelpCircle,
  Building2, Users, Package, Shield, BarChart3, Wrench,
  QrCode, Bell, Globe, Lock, Star, BadgeCheck
} from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { APP_NAME } from '@/lib/constants';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Perfect for small facilities',
    monthlyPrice: 49,
    annualPrice: 39,
    color: 'from-slate-500 to-slate-700',
    badge: null,
    cta: 'Start Free Trial',
    ctaHref: '/register',
    features: [
      'Up to 500 assets',
      '5 team members',
      'Asset registry & QR codes',
      'Issue tracking',
      'Email notifications',
      'Basic reporting',
      'Mobile app access',
      '5 GB document storage',
      'Email support',
    ],
    notIncluded: [
      'Predictive maintenance AI',
      'Advanced analytics',
      'SLA compliance tools',
      'API access',
      'SSO / SAML',
      'Custom integrations',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'For growing operations teams',
    monthlyPrice: 149,
    annualPrice: 119,
    color: 'from-blue-600 to-cyan-500',
    badge: 'Most Popular',
    cta: 'Start Free Trial',
    ctaHref: '/register',
    features: [
      'Unlimited assets',
      '25 team members',
      'All Starter features',
      'Predictive maintenance AI',
      'Advanced analytics & dashboards',
      'SLA compliance tools',
      'Full REST & Webhook API',
      'Slack & Teams integrations',
      '50 GB document storage',
      'Priority email & chat support',
      'Custom fields',
      'Scheduled reports',
    ],
    notIncluded: [
      'SSO / SAML',
      'Dedicated success manager',
      'On-premise deployment',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For large-scale operations',
    monthlyPrice: null,
    annualPrice: null,
    color: 'from-violet-600 to-purple-600',
    badge: 'Custom Pricing',
    cta: 'Contact Sales',
    ctaHref: '/contact',
    features: [
      'Unlimited assets & users',
      'All Professional features',
      'SSO / SAML authentication',
      'Dedicated success manager',
      'Custom SLA agreements',
      'On-premise or private cloud',
      'Unlimited storage',
      'Advanced security controls',
      'Custom integrations & API limits',
      'White-label options',
      'SLA-backed 24/7 support',
      'Quarterly business reviews',
    ],
    notIncluded: [],
  },
];

const COMPARISON = [
  {
    category: 'Assets & Users',
    rows: [
      { feature: 'Asset limit', starter: '500', professional: 'Unlimited', enterprise: 'Unlimited' },
      { feature: 'Team members', starter: '5', professional: '25', enterprise: 'Unlimited' },
      { feature: 'Locations / Sites', starter: '1', professional: '10', enterprise: 'Unlimited' },
    ],
  },
  {
    category: 'Core Features',
    rows: [
      { feature: 'Asset registry & history', starter: true, professional: true, enterprise: true },
      { feature: 'QR code generation & printing', starter: true, professional: true, enterprise: true },
      { feature: 'Issue tracking', starter: true, professional: true, enterprise: true },
      { feature: 'Predictive maintenance AI', starter: false, professional: true, enterprise: true },
      { feature: 'Preventive maintenance schedules', starter: false, professional: true, enterprise: true },
    ],
  },
  {
    category: 'Analytics & Reporting',
    rows: [
      { feature: 'Basic reports', starter: true, professional: true, enterprise: true },
      { feature: 'Advanced dashboards', starter: false, professional: true, enterprise: true },
      { feature: 'Custom report builder', starter: false, professional: true, enterprise: true },
      { feature: 'Scheduled email reports', starter: false, professional: true, enterprise: true },
      { feature: 'BI tool export / API', starter: false, professional: true, enterprise: true },
    ],
  },
  {
    category: 'Security & Compliance',
    rows: [
      { feature: 'Role-based access control', starter: true, professional: true, enterprise: true },
      { feature: 'Audit trail', starter: false, professional: true, enterprise: true },
      { feature: 'SLA compliance dashboard', starter: false, professional: true, enterprise: true },
      { feature: 'SSO / SAML', starter: false, professional: false, enterprise: true },
      { feature: 'SOC2 Type II certified', starter: true, professional: true, enterprise: true },
    ],
  },
  {
    category: 'Support',
    rows: [
      { feature: 'Email support', starter: true, professional: true, enterprise: true },
      { feature: 'Live chat support', starter: false, professional: true, enterprise: true },
      { feature: 'Dedicated success manager', starter: false, professional: false, enterprise: true },
      { feature: 'SLA-backed 24/7 support', starter: false, professional: false, enterprise: true },
    ],
  },
];

const FAQS = [
  {
    q: 'Can I switch plans at any time?',
    a: 'Yes. You can upgrade immediately and the prorated difference will be charged. Downgrades take effect at your next billing cycle.',
  },
  {
    q: 'Is there a free trial?',
    a: 'All Starter and Professional plans include a 14-day free trial with full feature access. No credit card required to start.',
  },
  {
    q: 'What happens when I exceed my asset limit?',
    a: "We'll notify you when you reach 90% capacity. You won't lose any data — we simply ask you to upgrade before adding more assets.",
  },
  {
    q: 'Do you offer annual billing discounts?',
    a: 'Yes. Annual billing saves you approximately 20% compared to monthly billing. Prices shown reflect the annual rate when toggled.',
  },
  {
    q: 'Can I add more team members than my plan allows?',
    a: 'You can add user packs (5 users / $15/mo) on Starter and Professional plans, or upgrade to Enterprise for unlimited users.',
  },
  {
    q: 'How does the Enterprise pricing work?',
    a: 'Enterprise is custom-priced based on asset count, user count, required integrations, and deployment model. Contact our sales team for a tailored quote.',
  },
  {
    q: 'Is my data secure?',
    a: `${APP_NAME} is SOC2 Type II certified. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We perform daily backups with 30-day retention.`,
  },
  {
    q: 'Can I export my data if I cancel?',
    a: 'Yes. You can export a full data dump (assets, issues, work orders, audit logs) at any time from your account settings.',
  },
];

function PlanCard({ plan, isAnnual }) {
  const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
  const isPopular = plan.badge === 'Most Popular';
  const isEnterprise = plan.id === 'enterprise';

  return (
    <div className={`relative rounded-2xl flex flex-col ${isPopular ? 'ring-2 ring-blue-500 shadow-2xl shadow-blue-500/20 scale-[1.02] z-10' : 'border border-slate-200 dark:border-slate-700 shadow-lg'} bg-white dark:bg-slate-900 overflow-hidden`}>
      {plan.badge && (
        <div className={`absolute top-0 inset-x-0 py-1.5 text-center text-xs font-semibold text-white ${isPopular ? 'bg-blue-600' : 'bg-violet-600'}`}>
          {plan.badge}
        </div>
      )}
      <div className={`p-8 ${plan.badge ? 'pt-10' : ''}`}>
        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} mb-4 shadow-lg`}>
          {plan.id === 'starter' && <Package className="w-6 h-6 text-white" />}
          {plan.id === 'professional' && <Zap className="w-6 h-6 text-white" />}
          {plan.id === 'enterprise' && <Building2 className="w-6 h-6 text-white" />}
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{plan.name}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{plan.tagline}</p>
        <div className="mb-6">
          {isEnterprise ? (
            <div className="text-3xl font-bold text-slate-900 dark:text-white">Custom</div>
          ) : (
            <div className="flex items-end gap-1.5">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">${price}</span>
              <span className="text-slate-500 dark:text-slate-400 mb-1.5">/ mo{isAnnual ? ', billed annually' : ''}</span>
            </div>
          )}
          {!isEnterprise && isAnnual && (
            <div className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/year vs monthly
            </div>
          )}
        </div>
        <Link
          href={plan.ctaHref}
          className={`block w-full py-3 rounded-xl text-sm font-semibold text-center transition-all ${
            isPopular
              ? 'text-white gradient-brand shadow-brand hover:shadow-brand-lg hover:scale-[1.01]'
              : isEnterprise
              ? 'text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90'
              : 'text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500'
          }`}
        >
          {plan.cta}
        </Link>
      </div>
      <div className="px-8 pb-8 flex-1 border-t border-slate-100 dark:border-slate-800 pt-6">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">What's included</p>
        <ul className="space-y-2.5">
          {plan.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
              <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              {f}
            </li>
          ))}
          {plan.notIncluded.map((f, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400 dark:text-slate-500">
              <X className="w-4 h-4 text-slate-300 dark:text-slate-600 mt-0.5 flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ComparisonCell({ val }) {
  if (val === true) return <Check className="w-5 h-5 text-emerald-500 mx-auto" />;
  if (val === false) return <X className="w-4 h-4 text-slate-300 dark:text-slate-600 mx-auto" />;
  return <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{val}</span>;
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
      >
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{q}</span>
        <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-6 pb-5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-4">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <BadgeCheck className="w-4 h-4" />
            Transparent pricing, no surprise fees
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
            Simple pricing that{' '}
            <span className="text-gradient">scales with you</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-10">
            Start free, grow confidently. Every plan includes a 14-day trial.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 bg-slate-100 dark:bg-slate-800 rounded-xl p-1.5">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${!isAnnual ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${isAnnual ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
            >
              Annual
              <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {PLANS.map(plan => (
              <PlanCard key={plan.id} plan={plan} isAnnual={isAnnual} />
            ))}
          </div>
          <p className="text-center text-sm text-slate-400 dark:text-slate-500 mt-8">
            All prices in USD. Annual plans billed in one payment. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Social Proof Strip */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-4 gap-8 text-center">
            {[
              { value: '2,400+', label: 'Companies trust us' },
              { value: '14-day', label: 'Free trial, no card' },
              { value: '99.9%', label: 'Uptime SLA' },
              { value: '< 2min', label: 'Avg. support response' },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Detailed feature comparison</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">See exactly what's included in each plan.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
                  <th className="text-left py-5 px-6 text-sm font-semibold text-slate-700 dark:text-slate-200 w-1/2">Feature</th>
                  {PLANS.map(p => (
                    <th key={p.id} className="text-center py-5 px-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      <div>{p.name}</div>
                      {p.monthlyPrice && (
                        <div className="text-xs font-normal text-slate-400 mt-0.5">
                          From ${isAnnual ? p.annualPrice : p.monthlyPrice}/mo
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((group, gi) => (
                  <React.Fragment key={`group-${gi}`}>
                    <tr className="bg-slate-50/60 dark:bg-slate-800/40">
                      <td colSpan={4} className="py-3 px-6 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {group.category}
                      </td>
                    </tr>
                    {group.rows.map((row, ri) => (
                      <tr key={`row-${gi}-${ri}`} className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors">
                        <td className="py-4 px-6 text-sm text-slate-700 dark:text-slate-300">{row.feature}</td>
                        <td className="py-4 px-4 text-center"><ComparisonCell val={row.starter} /></td>
                        <td className="py-4 px-4 text-center bg-blue-50/30 dark:bg-blue-900/10"><ComparisonCell val={row.professional} /></td>
                        <td className="py-4 px-4 text-center"><ComparisonCell val={row.enterprise} /></td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-50/60 dark:bg-slate-900/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
              <HelpCircle className="w-4 h-4" />
              Pricing FAQ
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Frequently asked questions</h2>
            <p className="text-slate-500 dark:text-slate-400">Can't find your answer? <Link href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">Contact us</Link>.</p>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 dark:bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Start your free 14-day trial today</h2>
          <p className="text-xl text-slate-300 mb-10">No credit card required. Full access to all Professional features.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all hover:scale-[1.02]">
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all">
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
