'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle, ArrowRight,
  Zap, Building2, Users, MessageSquare, HelpCircle, ChevronRight
} from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { APP_NAME } from '@/lib/constants';

const CONTACT_INFO = [
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@assetflow.io', 'support@assetflow.io'],
    desc: 'We reply within 2 business hours',
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+1 (415) 555-0182', 'Toll-free: 1-800-ASSETFL'],
    desc: 'Mon–Fri, 8am–6pm PST',
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['548 Market Street, Suite 29291', 'San Francisco, CA 94104'],
    desc: 'By appointment only',
    color: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    lines: ['Mon–Fri: 8:00 AM – 6:00 PM PST', 'Weekend: 10:00 AM – 2:00 PM PST'],
    desc: 'Enterprise SLA: 24/7 support',
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
  },
];

const SUBJECTS = [
  'General Inquiry',
  'Sales & Pricing',
  'Product Demo Request',
  'Technical Support',
  'Partnership',
  'Press & Media',
  'Careers',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  company: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject) e.subject = 'Please select a subject';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <MessageSquare className="w-4 h-4" />
            Get in touch
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
            We'd love to{' '}
            <span className="text-gradient">hear from you</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Whether you're evaluating {APP_NAME}, need support, or want to partner — our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTACT_INFO.map((info, i) => {
              const Icon = info.icon;
              return (
                <div key={i} className="glass-card rounded-xl p-5 card-hover">
                  <div className={`w-10 h-10 rounded-lg ${info.bg} flex items-center justify-center mb-4`}>
                    <Icon className={`w-5 h-5 ${info.color}`} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{info.title}</h3>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-sm font-medium text-slate-700 dark:text-slate-200">{line}</p>
                  ))}
                  <p className="text-xs text-slate-400 mt-2">{info.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-2xl p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center mb-2">
                      <CheckCircle className="w-10 h-10 text-emerald-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Message Sent!</h2>
                    <p className="text-slate-500 dark:text-slate-400 max-w-sm">
                      Thank you for reaching out. A member of our team will get back to you within 2 business hours.
                    </p>
                    <div className="pt-4 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => { setSubmitted(false); setForm(INITIAL_FORM); }}
                        className="px-6 py-3 rounded-xl text-sm font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all"
                      >
                        Send Another Message
                      </button>
                      <Link href="/" className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-colors text-center">
                        Back to Home
                      </Link>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Send us a message</h2>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">All fields marked with * are required.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        {/* Name */}
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Sarah Chen"
                            className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${errors.name ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-400 dark:focus:border-blue-500'}`}
                          />
                          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                        </div>
                        {/* Email */}
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                            Work Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="sarah@company.com"
                            className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${errors.email ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-400 dark:focus:border-blue-500'}`}
                          />
                          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                        </div>
                      </div>

                      {/* Company */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">Company Name</label>
                        <input
                          type="text"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Acme Corp"
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-blue-400 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                        />
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Subject <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${errors.subject ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-400 dark:focus:border-blue-500'}`}
                        >
                          <option value="">Select a subject...</option>
                          {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={5}
                          placeholder="Tell us how we can help..."
                          className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none ${errors.message ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-400 dark:focus:border-blue-500'}`}
                        />
                        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                        <p className="text-xs text-slate-400 mt-1 text-right">{form.message.length} characters</p>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-xl text-sm font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Right Panel */}
            <div className="lg:col-span-2 space-y-5">
              {/* Map Placeholder */}
              <div className="glass-card rounded-2xl overflow-hidden h-64 relative">
                <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">548 Market Street</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">San Francisco, CA 94104</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 pointer-events-none" />
                  {/* Grid lines */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
                  {/* Pin marker */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                    <div className="w-5 h-5 rounded-full bg-blue-600 border-2 border-white shadow-lg animate-pulse-slow" />
                    <div className="w-2 h-2 bg-blue-600 mx-auto -mt-0.5 clip-triangle" />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="glass-card rounded-2xl p-6 space-y-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Quick Links</h3>
                {[
                  { icon: HelpCircle, label: 'Browse the FAQ', href: '/faq', color: 'text-blue-600 dark:text-blue-400' },
                  { icon: Zap, label: 'Start Free Trial', href: '/register', color: 'text-emerald-600 dark:text-emerald-400' },
                  { icon: Users, label: 'Book a Demo', href: '/contact', color: 'text-violet-600 dark:text-violet-400' },
                  { icon: Building2, label: 'Enterprise Sales', href: '/pricing', color: 'text-amber-600 dark:text-amber-400' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <Link key={i} href={item.href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                      <Icon className={`w-5 h-5 ${item.color}`} />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200 flex-1">{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-500 transition-colors" />
                    </Link>
                  );
                })}
              </div>

              {/* Response time note */}
              <div className="glass-card rounded-2xl p-5 bg-blue-50/50 dark:bg-blue-900/10 border-blue-200/60 dark:border-blue-800/60">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Typical Response Times</span>
                </div>
                <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex justify-between"><span>Sales inquiries</span><span className="font-medium text-slate-700 dark:text-slate-300">Within 1 hour</span></div>
                  <div className="flex justify-between"><span>Technical support</span><span className="font-medium text-slate-700 dark:text-slate-300">Within 2 hours</span></div>
                  <div className="flex justify-between"><span>General inquiries</span><span className="font-medium text-slate-700 dark:text-slate-300">Within 1 business day</span></div>
                  <div className="flex justify-between"><span>Enterprise support</span><span className="font-medium text-emerald-600 dark:text-emerald-400">24/7 SLA-backed</span></div>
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
