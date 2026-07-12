import Link from 'next/link';
import {
  ArrowRight, Zap, Users, Heart, Globe, Shield, TrendingUp,
  Target, Lightbulb, Award, CheckCircle, Building2, MapPin,
  Linkedin, Twitter, Github, Mail
} from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { APP_NAME } from '@/lib/constants';

const STATS = [
  { value: '2019', label: 'Year Founded', icon: Building2, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { value: '2,400+', label: 'Enterprise Customers', icon: Users, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  { value: '50+', label: 'Team Members', icon: Heart, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20' },
  { value: '99.9%', label: 'Platform Uptime', icon: TrendingUp, color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-900/20' },
];

const TEAM = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Co-Founder',
    bio: 'Former VP of Operations at Siemens. Built and scaled facility management systems for 15+ years before founding AssetFlow.',
    avatar: 'SC',
    gradient: 'from-blue-500 to-cyan-500',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Marcus Williams',
    role: 'CTO & Co-Founder',
    bio: 'Previously Staff Engineer at Palantir. Leads all engineering, infrastructure, and product architecture at AssetFlow.',
    avatar: 'MW',
    gradient: 'from-violet-500 to-purple-600',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Priya Patel',
    role: 'VP of Product',
    bio: 'Spent 8 years at ServiceNow designing enterprise workflow products. Obsessed with turning complex operations into simple UX.',
    avatar: 'PP',
    gradient: 'from-emerald-500 to-teal-500',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'James O\'Brien',
    role: 'VP of Customer Success',
    bio: 'Led enterprise support at Salesforce for 6 years. Ensures every AssetFlow customer achieves measurable ROI within 90 days.',
    avatar: 'JO',
    gradient: 'from-amber-500 to-orange-500',
    linkedin: '#',
    twitter: '#',
  },
];

const VALUES = [
  {
    icon: Target,
    title: 'Customer Obsession',
    desc: 'Every decision starts with the customer. We measure success by your operational outcomes, not our feature count.',
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    icon: Lightbulb,
    title: 'Radical Simplicity',
    desc: 'Enterprise software doesn\'t have to be painful. We relentlessly simplify complexity without sacrificing power.',
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
  },
  {
    icon: Shield,
    title: 'Trust & Transparency',
    desc: 'We\'re honest about our roadmap, pricing, and limitations. Our customers\' trust is our most valuable asset.',
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    icon: Globe,
    title: 'Built to Last',
    desc: 'We build for the long term — sustainable growth, responsible engineering, and a platform you can bet your operations on.',
    color: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
  },
];

const MILESTONES = [
  { year: '2019', event: 'Founded in San Francisco. Seed round of $3M from Accel Partners.' },
  { year: '2020', event: 'Launched v1.0 with Asset Registry and QR Management. First 100 customers.' },
  { year: '2021', event: 'Series A — $15M. Launched Predictive Maintenance AI and iOS/Android apps.' },
  { year: '2022', event: 'Crossed 1,000 customers. Opened EMEA office in London. SOC2 Type II certified.' },
  { year: '2023', event: 'Series B — $42M. Launched Analytics suite and SLA Compliance module.' },
  { year: '2024', event: '2,400+ customers in 45 countries. Named a Gartner Cool Vendor in EAM.' },
];

export const metadata = {
  title: `About — ${APP_NAME}`,
  description: `Learn about the team, mission, and values behind ${APP_NAME}, the enterprise asset management platform.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />

      {/* Mission Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-8">
            <Zap className="w-4 h-4" />
            Our Mission
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-8">
            Modernizing the way the world{' '}
            <span className="text-gradient">manages its assets</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto mb-8">
            Billions of dollars are lost every year to unplanned equipment downtime, manual spreadsheet errors,
            and reactive maintenance cultures. {APP_NAME} was built to change that —
            giving operations teams the intelligent platform they deserve.
          </p>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            We believe that world-class asset management shouldn't require a six-figure implementation
            consultant or a PhD in enterprise software. It should just work.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-slate-50/60 dark:bg-slate-900/60 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="text-center group">
                  <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110`}>
                    <Icon className={`w-7 h-7 ${stat.color}`} />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium">
                Our Story
              </div>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                Born from frustration with legacy systems
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Before founding {APP_NAME}, our CEO Sarah spent 15 years watching facilities teams
                battle with fragmented spreadsheets, siloed maintenance logs, and decade-old software
                that couldn't keep pace with modern operations demands.
              </p>
              <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                In 2019, she teamed up with Marcus — a data infrastructure specialist — to build
                the platform she always wished she had. Starting with a small manufacturing plant
                in the Bay Area, they validated every feature against real operational pain points
                before writing a single line of product code.
              </p>
              <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                Today, {APP_NAME} helps more than 2,400 facilities teams across 45 countries manage
                their assets more intelligently, respond to issues faster, and prevent costly
                unplanned downtime.
              </p>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              {MILESTONES.map((m, i) => (
                <div key={i} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center shadow-brand flex-shrink-0">
                      <span className="text-white text-xs font-bold">{m.year.slice(2)}</span>
                    </div>
                    {i < MILESTONES.length - 1 && <div className="w-0.5 flex-1 bg-slate-200 dark:bg-slate-700 mt-2" />}
                  </div>
                  <div className="pb-4">
                    <div className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-1">{m.year}</div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-slate-50/60 dark:bg-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
              <Users className="w-4 h-4" />
              Our Leadership
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Meet the team behind {APP_NAME}
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Operators, engineers, and customer success experts united by one goal: making your operations team extraordinary.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 card-hover group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-lg font-bold shadow-lg mb-5 transition-transform group-hover:scale-105`}>
                  {member.avatar}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-0.5">{member.name}</h3>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{member.bio}</p>
                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <a href={member.linkedin} className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href={member.twitter} className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
              <Award className="w-4 h-4" />
              What We Stand For
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our core values</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              These principles guide every product decision, hiring choice, and customer interaction.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="glass-card rounded-2xl p-6 card-hover">
                  <div className={`w-12 h-12 rounded-xl ${v.bg} flex items-center justify-center mb-5`}>
                    <Icon className={`w-6 h-6 ${v.color}`} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Press / Recognition strip */}
      <section className="py-16 bg-slate-50/60 dark:bg-slate-900/60 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-8">Recognized by</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {['Gartner Cool Vendor', 'G2 High Performer', 'Capterra Best Value', 'Forbes Cloud 100 Watchlist', 'Inc. 500 Fastest Growing'].map((award, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Award className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium">{award}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 dark:bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Want to join the team?
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            We're hiring across engineering, product, sales, and customer success.
            Help us build the future of enterprise operations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all hover:scale-[1.02]">
              View Open Roles <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all">
              <Mail className="w-4 h-4" />
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
