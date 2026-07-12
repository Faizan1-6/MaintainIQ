'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Zap, Eye, EyeOff, Loader2, CheckCircle2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { APP_NAME } from '@/lib/constants';

function getStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  // normalise to 4 segments
  return Math.min(4, Math.ceil((score / 5) * 4));
}

const strengthConfig = [
  { label: 'Too weak', color: 'bg-red-400' },
  { label: 'Weak', color: 'bg-orange-400' },
  { label: 'Fair', color: 'bg-yellow-400' },
  { label: 'Strong', color: 'bg-emerald-400' },
];

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const strength = password ? getStrength(password) : 0;
  const strengthInfo = strength > 0 ? strengthConfig[strength - 1] : null;
  const passwordMatch = confirmPassword && password !== confirmPassword;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwordMatch) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 flex items-center justify-center p-4">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-10 h-10 gradient-brand rounded-xl flex items-center justify-center shadow-brand">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">{APP_NAME}</span>
        </div>

        <div className="glass-card rounded-2xl p-8 lg:p-10">
          {!success ? (
            <>
              <div className="flex items-center justify-center mb-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Lock className="w-7 h-7 text-blue-600" />
                </div>
              </div>

              <div className="text-center mb-7">
                <h1 className="text-2xl font-bold text-slate-900">Set new password</h1>
                <p className="mt-2 text-slate-500 text-sm">
                  Create a strong, unique password for your {APP_NAME} account.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* New Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                    New Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Min. 8 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                  {/* Strength indicator */}
                  {password && (
                    <div className="mt-2 space-y-1.5">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4].map((seg) => (
                          <div
                            key={seg}
                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                              seg <= strength
                                ? strengthInfo?.color
                                : 'bg-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-xs font-medium ${
                        strength === 4 ? 'text-emerald-600' :
                        strength === 3 ? 'text-yellow-600' :
                        strength === 2 ? 'text-orange-600' : 'text-red-500'
                      }`}>
                        {strengthInfo?.label} password
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">
                    Confirm New Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className={`h-11 pr-11 border-slate-200 focus:ring-2 transition-all ${
                        passwordMatch
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-500/20'
                          : confirmPassword && !passwordMatch
                          ? 'border-emerald-400 focus:border-emerald-400 focus:ring-emerald-500/20'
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
                    <p className="text-xs text-red-500">Passwords do not match</p>
                  )}
                  {confirmPassword && !passwordMatch && (
                    <p className="text-xs text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Passwords match
                    </p>
                  )}
                </div>

                {/* Requirements */}
                <div className="bg-slate-50 rounded-xl p-3.5 space-y-1.5">
                  <p className="text-xs font-semibold text-slate-600 mb-2">Password requirements:</p>
                  {[
                    { text: 'At least 8 characters', met: password.length >= 8 },
                    { text: 'Upper & lowercase letters', met: /[A-Z]/.test(password) && /[a-z]/.test(password) },
                    { text: 'At least one number', met: /[0-9]/.test(password) },
                    { text: 'Special character (e.g. @, #, !)', met: /[^A-Za-z0-9]/.test(password) },
                  ].map(({ text, met }) => (
                    <div key={text} className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        met ? 'bg-emerald-100' : 'bg-slate-200'
                      }`}>
                        {met && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                      </div>
                      <span className={`text-xs transition-colors ${met ? 'text-emerald-700' : 'text-slate-500'}`}>{text}</span>
                    </div>
                  ))}
                </div>

                <Button
                  type="submit"
                  disabled={loading || !!passwordMatch || !password || !confirmPassword}
                  className="w-full h-11 gradient-brand shadow-brand hover:opacity-90 transition-opacity font-semibold text-white border-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Updating password…
                    </>
                  ) : (
                    'Reset Password'
                  )}
                </Button>
              </form>

              <div className="mt-5 text-center">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
                >
                  Back to sign in
                </Link>
              </div>
            </>
          ) : (
            /* ── Success state ── */
            <div className="text-center py-4">
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-16 h-16">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                  </div>
                  <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-30" />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-slate-900">Password updated!</h2>
              <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                Your password has been successfully reset. You can now sign in with your new password.
              </p>

              <Link href="/login" className="block mt-6">
                <Button className="w-full h-11 gradient-brand shadow-brand hover:opacity-90 transition-opacity font-semibold text-white border-0">
                  Continue to sign in
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
