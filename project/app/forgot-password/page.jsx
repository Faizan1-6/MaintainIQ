'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Zap, Mail, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { APP_NAME } from '@/lib/constants';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 flex items-center justify-center p-4">
      {/* Subtle background orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-10 h-10 gradient-brand rounded-xl flex items-center justify-center shadow-brand">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">{APP_NAME}</span>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8 lg:p-10">
          {!sent ? (
            <>
              {/* Icon header */}
              <div className="flex items-center justify-center mb-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Mail className="w-7 h-7 text-blue-600" />
                </div>
              </div>

              <div className="text-center mb-7">
                <h1 className="text-2xl font-bold text-slate-900">Forgot your password?</h1>
                <p className="mt-2 text-slate-500 text-sm leading-relaxed">
                  No worries — enter your work email and we&apos;ll send a reset link straight to your inbox.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                    Work Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 gradient-brand shadow-brand hover:opacity-90 transition-opacity font-semibold text-white border-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending link…
                    </>
                  ) : (
                    'Send Reset Link'
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to sign in
                </Link>
              </div>
            </>
          ) : (
            /* ── Success state ── */
            <div className="text-center py-4">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-slate-900">Check your inbox</h2>
              <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                We sent a password reset link to{' '}
                <span className="font-semibold text-slate-700">{email}</span>.
                The link expires in 30 minutes.
              </p>

              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-left">
                <p className="text-sm text-blue-700 font-medium mb-1">Didn&apos;t receive it?</p>
                <ul className="text-xs text-blue-600 space-y-1 list-disc list-inside">
                  <li>Check your spam or junk folder</li>
                  <li>Make sure the email address is correct</li>
                  <li>Allow a few minutes for delivery</li>
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Button
                  onClick={() => { setSent(false); setEmail(''); }}
                  variant="outline"
                  className="w-full h-11 border-slate-200 text-slate-700 hover:bg-slate-50"
                >
                  Try a different email
                </Button>
                <Link href="/login">
                  <Button
                    className="w-full h-11 gradient-brand shadow-brand hover:opacity-90 transition-opacity font-semibold text-white border-0"
                  >
                    Back to sign in
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Protected by {APP_NAME} · Enterprise security
        </p>
      </div>
    </div>
  );
}
