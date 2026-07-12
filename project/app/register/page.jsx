'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Zap, Check, Eye, EyeOff, Loader2,
  Users, TrendingUp, Shield, Wrench,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { APP_NAME } from '@/lib/constants';

const benefits = [
  { icon: Shield, text: 'SOC 2 Type II certified — your data stays safe' },
  { icon: TrendingUp, text: 'Cut unplanned downtime by up to 62%' },
  { icon: Users, text: 'Unlimited team members on all plans' },
  { icon: Wrench, text: 'Dedicated onboarding & 24/7 support' },
];

const roles = ['Administrator', 'Supervisor', 'Technician', 'Reporter'];

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    company: '',
    password: '',
    confirmPassword: '',
    role: '',
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const passwordMatch = form.password && form.confirmPassword && form.password !== form.confirmPassword;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* ── Left panel ── */}
      <div className="relative flex-1 gradient-brand flex flex-col justify-between p-10 lg:p-14 overflow-hidden lg:min-h-screen min-h-[260px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-12 -left-20 w-72 h-72 bg-blue-900/20 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-cyan-300/10 rounded-full blur-2xl" />
        </div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/30">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">{APP_NAME}</span>
        </div>

        {/* Main copy */}
        <div className="relative z-10 space-y-8">
          <div>
            <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">
              Join 2,400+ operations teams
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
              Start managing assets<br />
              <span className="text-blue-200">the smart way.</span>
            </h2>
            <p className="mt-3 text-blue-100 text-base leading-relaxed max-w-sm">
              Set up your workspace in minutes. No credit card required for the 14-day trial.
            </p>
          </div>

          <ul className="space-y-3">
            {benefits.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-blue-50 text-sm">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Social proof */}
        <div className="relative z-10 flex items-center gap-4">
          <div className="flex -space-x-2">
            {['AR', 'BK', 'CL', 'DM'].map((initials) => (
              <div
                key={initials}
                className="w-8 h-8 rounded-full bg-white/30 border-2 border-white/50 flex items-center justify-center text-xs text-white font-bold"
              >
                {initials}
              </div>
            ))}
          </div>
          <p className="text-blue-100 text-sm">
            <span className="font-semibold text-white">180+</span> teams joined this month
          </p>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex items-center justify-center bg-white p-8 lg:p-14">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 gradient-brand rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-800">{APP_NAME}</span>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
            <p className="mt-1.5 text-slate-500 text-sm">Free 14-day trial · No credit card required</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <Label htmlFor="fullName" className="text-sm font-medium text-slate-700">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Jane Smith"
                value={form.fullName}
                onChange={set('fullName')}
                required
                className="h-11 border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            {/* Work Email */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium text-slate-700">Work Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="jane@company.com"
                value={form.email}
                onChange={set('email')}
                required
                className="h-11 border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            {/* Company */}
            <div className="space-y-1.5">
              <Label htmlFor="company" className="text-sm font-medium text-slate-700">Company Name</Label>
              <Input
                id="company"
                type="text"
                placeholder="Acme Corporation"
                value={form.company}
                onChange={set('company')}
                required
                className="h-11 border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-medium text-slate-700">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min. 8 characters"
                  value={form.password}
                  onChange={set('password')}
                  required
                  className="h-11 pr-11 border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={set('confirmPassword')}
                  required
                  className={`h-11 pr-11 border-slate-200 focus:ring-2 transition-all ${
                    passwordMatch
                      ? 'border-red-400 focus:border-red-400 focus:ring-red-500/20'
                      : 'focus:border-blue-400 focus:ring-blue-500/20'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passwordMatch && (
                <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
              )}
            </div>

            {/* Role select */}
            <div className="space-y-1.5">
              <Label htmlFor="role" className="text-sm font-medium text-slate-700">Your Role</Label>
              <select
                id="role"
                value={form.role}
                onChange={set('role')}
                required
                className="w-full h-11 px-3 rounded-md border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
              >
                <option value="" disabled>Select your role…</option>
                {roles.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={set('terms')}
                required
                className="w-4 h-4 mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 shrink-0"
              />
              <span className="text-sm text-slate-600 leading-relaxed">
                I agree to the{' '}
                <Link href="/terms" className="text-blue-600 hover:text-blue-700 font-medium underline underline-offset-2">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-blue-600 hover:text-blue-700 font-medium underline underline-offset-2">Privacy Policy</Link>
              </span>
            </label>

            <Button
              type="submit"
              disabled={loading || passwordMatch}
              className="w-full h-11 gradient-brand shadow-brand hover:opacity-90 transition-opacity font-semibold text-white border-0 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating account…
                </>
              ) : (
                'Create free account'
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
