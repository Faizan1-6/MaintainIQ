'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Zap, Loader2, CheckCircle2, RefreshCw, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { APP_NAME } from '@/lib/constants';

const OTP_LENGTH = 6;
const RESEND_TIMEOUT = 60;

export default function OTPPage() {
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(''));
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(RESEND_TIMEOUT);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) {
      setCanResend(true);
      return;
    }
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  const handleChange = (index, value) => {
    // Allow only single digit
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);
    setError('');

    // Auto-advance
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        const next = [...digits];
        next[index] = '';
        setDigits(next);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        const next = [...digits];
        next[index - 1] = '';
        setDigits(next);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = [...digits];
    pasted.split('').forEach((ch, i) => { next[i] = ch; });
    setDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleVerify = () => {
    const code = digits.join('');
    if (code.length < OTP_LENGTH) {
      setError('Please enter all 6 digits.');
      return;
    }
    setLoading(true);
    setError('');
    setTimeout(() => {
      setLoading(false);
      setVerified(true);
    }, 1800);
  };

  const handleResend = () => {
    setDigits(Array(OTP_LENGTH).fill(''));
    setTimer(RESEND_TIMEOUT);
    setCanResend(false);
    setError('');
    inputRefs.current[0]?.focus();
  };

  const filled = digits.filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 flex items-center justify-center p-4">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/3 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-cyan-100/40 rounded-full blur-3xl" />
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
          {!verified ? (
            <>
              <div className="flex items-center justify-center mb-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Shield className="w-7 h-7 text-blue-600" />
                </div>
              </div>

              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Two-factor verification</h1>
                <p className="mt-2 text-slate-500 text-sm leading-relaxed">
                  We sent a 6-digit code to{' '}
                  <span className="font-semibold text-slate-700">s***@company.com</span>.
                  <br />Enter it below to continue.
                </p>
              </div>

              {/* OTP digit boxes */}
              <div className="flex gap-2.5 justify-center mb-2" onPaste={handlePaste}>
                {digits.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => { inputRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={d}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className={`w-11 h-14 text-center text-xl font-bold rounded-xl border-2 transition-all duration-150 outline-none bg-white
                      ${d
                        ? 'border-blue-500 text-blue-600 shadow-sm shadow-blue-100'
                        : error
                        ? 'border-red-400 text-slate-700'
                        : 'border-slate-200 text-slate-700 focus:border-blue-400 focus:shadow-sm focus:shadow-blue-100'
                      }`}
                  />
                ))}
              </div>

              {error && (
                <p className="text-center text-xs text-red-500 mt-2">{error}</p>
              )}

              {/* Progress dots */}
              <div className="flex justify-center gap-1.5 mt-4 mb-6">
                {digits.map((d, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                      d ? 'bg-blue-500 scale-125' : 'bg-slate-300'
                    }`}
                  />
                ))}
              </div>

              <Button
                onClick={handleVerify}
                disabled={loading || filled === 0}
                className="w-full h-11 gradient-brand shadow-brand hover:opacity-90 transition-opacity font-semibold text-white border-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying…
                  </>
                ) : (
                  `Verify Code ${filled > 0 ? `(${filled}/${OTP_LENGTH})` : ''}`
                )}
              </Button>

              {/* Resend */}
              <div className="mt-6 text-center">
                {canResend ? (
                  <button
                    onClick={handleResend}
                    className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Resend code
                  </button>
                ) : (
                  <p className="text-sm text-slate-500">
                    Resend code in{' '}
                    <span className="font-semibold text-slate-700 tabular-nums">
                      {String(Math.floor(timer / 60)).padStart(2, '0')}:{String(timer % 60).padStart(2, '0')}
                    </span>
                  </p>
                )}
              </div>

              <div className="mt-4 text-center">
                <Link
                  href="/login"
                  className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Use a different account
                </Link>
              </div>
            </>
          ) : (
            /* ── Verified state ── */
            <div className="text-center py-6">
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-20 h-20">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                  <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-20" />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-slate-900">Identity verified!</h2>
              <p className="mt-2 text-slate-500 text-sm">
                Two-factor authentication successful. Redirecting you to your dashboard…
              </p>

              <div className="mt-6 flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                <span className="text-sm text-slate-500">Logging you in securely</span>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          {APP_NAME} uses industry-standard 2FA to keep your account secure.
        </p>
      </div>
    </div>
  );
}
