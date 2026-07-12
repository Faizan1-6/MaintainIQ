'use client';
import Link from 'next/link';
import {
  Zap, ArrowRight, CheckCircle, Package, BarChart3, Shield, Users,
  QrCode, Wrench, Bell, Star, ChevronRight, Play, TrendingUp,
  Clock, AlertCircle, Activity, Globe, Award, Cpu
} from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';

const FEATURES = [
  {
    icon: Package,
    title: 'Smart Asset Registry',
    desc: 'Centralize every asset with rich metadata, photos, documents, and full lifecycle history. Know exactly what you own and where.',
    color: 'from-blue-500 to-cyan-500',
    light: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
  {
    icon: QrCode,
    title: 'QR Code Integration',
    desc: 'Generate and print QR labels for instant asset identification. Scan to view details, report issues, or log inspections in seconds.',
    color: 'from-emerald-500 to-teal-500',
    light: 'bg-emerald-50 dark:bg-emerald-900/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: AlertCircle,
    title: 'Issue Management',
    desc: 'Streamlined issue reporting with AI-powered triage, priority assignment, and real-time tracking from report to resolution.',
    color: 'from-amber-500 to-orange-500',
    light: 'bg-amber-50 dark:bg-amber-900/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  {
    icon: Wrench,
    title: 'Predictive Maintenance',
    desc: 'AI analyzes asset health scores and usage patterns to predict failures before they happen, reducing downtime by up to 47%.',
    color: 'from-violet-500 to-purple-500',
    light: 'bg-violet-50 dark:bg-violet-900/20',
    iconColor: 'text-violet-600 dark:text-violet-400',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    desc: 'Executive dashboards with KPI cards, cost analysis, technician performance, and department-level health heatmaps.',
    color: 'from-rose-500 to-pink-500',
    light: 'bg-rose-50 dark:bg-rose-900/20',
    iconColor: 'text-rose-600 dark:text-rose-400',
  },
  {
    icon: Shield,
    title: 'SLA & Compliance',
    desc: 'Automated SLA tracking, breach alerts, and full audit trails ensure you meet regulatory requirements with zero manual effort.',
    color: 'from-slate-600 to-slate-800',
    light: 'bg-slate-50 dark:bg-slate-800/50',
    iconColor: 'text-slate-600 dark:text-slate-400',
  },
];

const STATS = [
  { value: '99.9%', label: 'Platform Uptime', icon: Activity },
  { value: '47%', label: 'Downtime Reduction', icon: TrendingUp },
  { value: '4.2h', label: 'Avg Resolution Time', icon: Clock },
  { value: '2,400+', label: 'Companies Trust Us', icon: Globe },
];

const TESTIMONIALS = [
  {
    quote: 'AssetFlow transformed how we manage our 800+ facility assets. Issue resolution time dropped by 60% in the first month alone.',
    name: 'Amanda Chen',
    role: 'Facilities Director, Meridian Healthcare',
    avatar: 'AC',
    rating: 5,
  },
  {
    quote: 'The predictive maintenance alerts alone have saved us over $140,000 in emergency repairs this year. The ROI is undeniable.',
    name: 'Marcus Rodriguez',
    role: 'VP Operations, Pacific Manufacturing',
    avatar: 'MR',
    rating: 5,
  },
  {
    quote: 'Onboarded 12 technicians in under a day. The mobile QR scanning workflow is brilliant — our team loves it.',
    name: 'Sophie Laurent',
    role: 'Plant Manager, EnviroTech Solutions',
    avatar: 'SL',
    rating: 5,
  },
];

const PRICING_PLANS = [
  {
    name: 'Starter',
    price: 49,
    period: 'per month',
    desc: 'Perfect for small facilities getting started with asset management.',
    features: ['Up to 100 assets', '5 team members', 'Basic issue tracking', 'QR code generation', 'Email support'],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: 149,
    period: 'per month',
    desc: 'The complete solution for growing operations teams.',
    features: ['Up to 1,000 assets', 'Unlimited team members', 'AI-powered triage', 'Predictive maintenance', 'Analytics & reports', 'SLA tracking', 'Priority support'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: null,
    period: 'custom pricing',
    desc: 'For large-scale operations with complex requirements.',
    features: ['Unlimited assets', 'SSO & SAML', 'Custom integrations', 'Dedicated CSM', 'SLA guarantee', 'On-premise option', '24/7 phone support'],
    cta: 'Contact Sales',
    popular: false,
  },
];

const PROCESS_STEPS = [
  { step: '01', title: 'Register Assets', desc: 'Add assets manually or bulk import via CSV. Attach photos, documents, and specs.' },
  { step: '02', title: 'Deploy QR Labels', desc: 'Print QR codes and attach them to assets. Anyone can scan to view or report.' },
  { step: '03', title: 'Track & Respond', desc: 'Issues are auto-triaged and assigned. Technicians resolve with full accountability.' },
  { step: '04', title: 'Optimize Operations', desc: 'Analytics surface bottlenecks, cost drivers, and upcoming maintenance needs.' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-dot-pattern opacity-50 dark:opacity-20" />
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/8 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Trusted by 2,400+ operations teams worldwide
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-6">
            Enterprise Asset
            <span className="block text-gradient mt-1">Management,</span>
            Reimagined
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-10">
            Track, maintain, and optimize every asset in your facility — from QR scanning to AI-powered
            predictive maintenance. Cut downtime by 47% in your first 90 days.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <Link
              href="/register"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Free — No Card Needed
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/features"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            >
              <Play className="w-4 h-4" />
              Watch Demo
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            {['No credit card', 'Free 14-day trial', 'Cancel anytime'].map((item, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Dashboard Preview */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 mx-4 h-6 rounded-md bg-white dark:bg-slate-700 flex items-center px-3">
                <span className="text-xs text-slate-400">app.assetflow.com/admin</span>
              </div>
            </div>

            {/* Dashboard preview content */}
            <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-900">
              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { label: 'Total Assets', value: '1,284', change: '+24', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
                  { label: 'Active', value: '1,102', change: '86%', color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                  { label: 'Open Issues', value: '89', change: '-12%', color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
                  { label: 'Critical', value: '12', change: 'Urgent', color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
                ].map((stat, i) => (
                  <div key={i} className="glass-card rounded-xl p-3 sm:p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{stat.label}</p>
                    <p className={`text-xl sm:text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 ${stat.bg} ${stat.color} font-medium`}>{stat.change}</span>
                  </div>
                ))}
              </div>

              {/* Asset table preview */}
              <div className="glass-card rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Recent Assets</span>
                  <span className="text-xs text-blue-600 dark:text-blue-400">View all →</span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    { name: 'Industrial Air Compressor A1', cat: 'Mechanical', status: 'Active', health: 92, color: 'text-emerald-600', dot: 'bg-emerald-500' },
                    { name: 'CNC Milling Machine B3', cat: 'Machinery', status: 'Maintenance', health: 61, color: 'text-amber-600', dot: 'bg-amber-500' },
                    { name: 'HVAC Roof Unit D7', cat: 'Electrical', status: 'Critical', health: 34, color: 'text-red-600', dot: 'bg-red-500' },
                  ].map((asset, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 py-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                        <Package className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white truncate">{asset.name}</p>
                        <p className="text-xs text-slate-400">{asset.cat}</p>
                      </div>
                      <div className="hidden sm:flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700">
                          <div
                            className={`h-full rounded-full ${asset.health > 80 ? 'bg-emerald-500' : asset.health > 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${asset.health}%` }}
                          />
                        </div>
                        <span className={`text-xs font-medium ${asset.color}`}>{asset.health}%</span>
                      </div>
                      <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full border ${
                        asset.status === 'Active' ? 'status-active' : asset.status === 'Maintenance' ? 'status-maintenance' : 'status-critical'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${asset.dot}`} />
                        {asset.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─────────────────────────────────────────────── */}
      <section className="py-16 bg-slate-900 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Platform Capabilities</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
              Everything your operations team needs
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-slate-500 dark:text-slate-400">
              From asset registration to predictive maintenance, AssetFlow covers the entire lifecycle of your facility assets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="group glass-card rounded-2xl p-6 card-hover"
                >
                  <div className={`w-12 h-12 rounded-xl ${feature.light} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                    <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Simple Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
              Up and running in hours, not months
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} className="relative">
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-slate-200 dark:from-blue-900 dark:to-slate-700 z-0" />
                )}
                <div className="relative glass-card rounded-2xl p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl gradient-brand flex items-center justify-center mx-auto mb-4 shadow-brand">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Customer Stories</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
              Loved by operations leaders worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="glass-card rounded-2xl p-6">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-sm font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING PREVIEW ──────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Transparent Pricing</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
              Plans that scale with your operations
            </h2>
            <p className="max-w-xl mx-auto text-lg text-slate-500 dark:text-slate-400">
              Start free for 14 days. No credit card required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-6 sm:p-8 flex flex-col ${
                  plan.popular
                    ? 'gradient-brand text-white shadow-brand-lg scale-[1.02]'
                    : 'glass-card'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold bg-amber-400 text-amber-900">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className={`text-lg font-bold mb-1 ${plan.popular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{plan.name}</h3>
                  <p className={`text-xs mb-4 ${plan.popular ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>{plan.desc}</p>
                  {plan.price ? (
                    <div className="flex items-baseline gap-1">
                      <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>${plan.price}</span>
                      <span className={`text-sm ${plan.popular ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>/mo</span>
                    </div>
                  ) : (
                    <div className={`text-2xl font-bold ${plan.popular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>Custom</div>
                  )}
                </div>

                <ul className="flex-1 space-y-3 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <CheckCircle className={`w-4 h-4 shrink-0 ${plan.popular ? 'text-blue-200' : 'text-emerald-500'}`} />
                      <span className={plan.popular ? 'text-blue-50' : 'text-slate-600 dark:text-slate-400'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.price ? '/register' : '/contact'}
                  className={`block text-center px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                    plan.popular
                      ? 'bg-white text-blue-600 hover:bg-blue-50'
                      : 'border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-slate-400 mt-8">
            All plans include a 14-day free trial. No setup fees.
          </p>
        </div>
      </section>

      {/* ─── CTA SECTION ──────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 gradient-brand opacity-95" />
            <div className="absolute inset-0 bg-dot-pattern opacity-10" />
            <div className="relative px-8 py-16">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to transform your operations?
              </h2>
              <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
                Join 2,400+ operations teams who use AssetFlow to reduce downtime, cut costs, and keep their facilities running at peak performance.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/register"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold bg-white text-blue-600 hover:bg-blue-50 transition-all hover:scale-[1.02] shadow-lg"
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white border border-white/30 hover:bg-white/10 transition-all"
                >
                  Talk to Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
