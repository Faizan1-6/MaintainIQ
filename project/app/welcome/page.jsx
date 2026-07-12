'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Zap, Plus, Trash2, Loader2, CheckCircle2,
  Building2, Users, ArrowRight, ArrowLeft,
  LayoutDashboard, PackageSearch, Bell, BookOpen, Rocket,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { APP_NAME } from '@/lib/constants';

const INDUSTRIES = [
  'Manufacturing', 'Oil & Gas', 'Mining', 'Construction', 'Transportation',
  'Utilities', 'Healthcare', 'Facilities Management', 'Government', 'Other',
];

const COMPANY_SIZES = [
  '1–10 employees', '11–50 employees', '51–200 employees',
  '201–500 employees', '501–1,000 employees', '1,000+ employees',
];

const nextActions = [
  {
    icon: PackageSearch,
    title: 'Add your first asset',
    description: 'Import via CSV or add assets one by one.',
    href: '/assets/new',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: LayoutDashboard,
    title: 'Explore your dashboard',
    description: 'Get a real-time view of your operations.',
    href: '/dashboard',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Bell,
    title: 'Configure alert rules',
    description: 'Set up predictive maintenance notifications.',
    href: '/settings/alerts',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: BookOpen,
    title: 'Read the quickstart guide',
    description: 'Learn the core features in 10 minutes.',
    href: '/docs/quickstart',
    color: 'bg-emerald-50 text-emerald-600',
  },
];

const STEPS = [
  { id: 1, label: 'Organization' },
  { id: 2, label: 'Invite Team' },
  { id: 3, label: 'All Set!' },
];

export default function WelcomePage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Step 1 state
  const [org, setOrg] = useState({ name: '', industry: '', size: '' });

  // Step 2 state
  const [invites, setInvites] = useState(['', '', '', '', '']);

  const setOrgField = (field) => (e) =>
    setOrg((prev) => ({ ...prev, [field]: e.target.value }));

  const setInvite = (index, value) =>
    setInvites((prev) => prev.map((v, i) => (i === index ? value : v)));

  const clearInvite = (index) =>
    setInvites((prev) => prev.map((v, i) => (i === index ? '' : v)));

  const handleNext = () => {
    if (step < 3) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep((s) => s + 1);
      }, 600);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const progressPct = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-slate-50 flex items-center justify-center p-4">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-10 right-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-violet-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-10 h-10 gradient-brand rounded-xl flex items-center justify-center shadow-brand">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">{APP_NAME}</span>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            {STEPS.map((s) => (
              <div key={s.id} className="flex items-center gap-1.5">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  step > s.id
                    ? 'bg-blue-500 text-white'
                    : step === s.id
                    ? 'gradient-brand text-white shadow-brand'
                    : 'bg-slate-200 text-slate-400'
                }`}>
                  {step > s.id ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.id}
                </div>
                <span className={`text-xs font-medium hidden sm:inline transition-colors ${
                  step >= s.id ? 'text-slate-700' : 'text-slate-400'
                }`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full gradient-brand rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-right text-xs text-slate-400 mt-1">Step {step} of {STEPS.length}</p>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8 lg:p-10">

          {/* ── Step 1: Organization setup ── */}
          {step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Set up your organization</h2>
                  <p className="text-sm text-slate-500">Tell us a bit about your company</p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="orgName" className="text-sm font-medium text-slate-700">
                    Organization Name <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="orgName"
                    type="text"
                    placeholder="Acme Corporation"
                    value={org.name}
                    onChange={setOrgField('name')}
                    className="h-11 border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="industry" className="text-sm font-medium text-slate-700">
                    Industry <span className="text-red-400">*</span>
                  </Label>
                  <select
                    id="industry"
                    value={org.industry}
                    onChange={setOrgField('industry')}
                    className="w-full h-11 px-3 rounded-md border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  >
                    <option value="" disabled>Select your industry…</option>
                    {INDUSTRIES.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="size" className="text-sm font-medium text-slate-700">
                    Company Size <span className="text-red-400">*</span>
                  </Label>
                  <select
                    id="size"
                    value={org.size}
                    onChange={setOrgField('size')}
                    className="w-full h-11 px-3 rounded-md border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  >
                    <option value="" disabled>Select company size…</option>
                    {COMPANY_SIZES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ── Step 2: Invite team ── */}
          {step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 bg-violet-50 rounded-xl flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Invite your team</h2>
                  <p className="text-sm text-slate-500">Add up to 5 colleagues to get started</p>
                </div>
              </div>

              <div className="space-y-3">
                {invites.map((email, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Input
                        type="email"
                        placeholder={`teammate${i + 1}@company.com`}
                        value={email}
                        onChange={(e) => setInvite(i, e.target.value)}
                        className="h-11 border-slate-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 transition-all pr-9"
                      />
                      {email && (
                        <button
                          type="button"
                          onClick={() => clearInvite(i)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      email ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {i + 1}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 bg-violet-50 rounded-xl p-4">
                <p className="text-sm text-violet-800 font-medium">
                  Invites will be sent after setup is complete.
                </p>
                <p className="text-xs text-violet-600 mt-1">
                  Team members can also be invited from Settings → Team at any time. You can skip this step.
                </p>
              </div>
            </div>
          )}

          {/* ── Step 3: All set ── */}
          {step === 3 && (
            <div>
              <div className="text-center mb-8">
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                    <Rocket className="w-8 h-8 text-emerald-500" />
                  </div>
                  <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-20" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">You&apos;re all set! 🎉</h2>
                <p className="mt-2 text-slate-500 text-sm">
                  {org.name ? `Welcome to ${APP_NAME}, ${org.name}!` : `Welcome to ${APP_NAME}!`}{' '}
                  Here are some great first steps to get the most out of your new platform.
                </p>
              </div>

              <div className="space-y-3">
                {nextActions.map(({ icon: Icon, title, description, href, color }) => (
                  <Link
                    key={title}
                    href={href}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all group"
                  >
                    <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-400 transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className={`mt-8 flex gap-3 ${step === 1 ? 'justify-end' : 'justify-between'}`}>
            {step > 1 && step < 3 && (
              <Button
                variant="outline"
                onClick={handleBack}
                className="h-11 px-5 border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Back
              </Button>
            )}

            {step < 3 ? (
              <Button
                onClick={handleNext}
                disabled={loading || (step === 1 && (!org.name || !org.industry || !org.size))}
                className="h-11 px-6 gradient-brand shadow-brand hover:opacity-90 transition-opacity font-semibold text-white border-0 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving…
                  </>
                ) : (
                  <>
                    {step === 2 ? 'Finish setup' : 'Continue'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            ) : (
              <Link href="/dashboard" className="flex-1">
                <Button className="w-full h-11 gradient-brand shadow-brand hover:opacity-90 transition-opacity font-semibold text-white border-0">
                  Go to Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            )}
          </div>

          {/* Skip invite step */}
          {step === 2 && (
            <div className="text-center mt-4">
              <button
                onClick={handleNext}
                className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
              >
                Skip for now
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Need help? Visit our{' '}
          <Link href="/docs" className="text-blue-500 hover:text-blue-600 underline">
            help center
          </Link>
          {' '}or chat with support.
        </p>
      </div>
    </div>
  );
}
