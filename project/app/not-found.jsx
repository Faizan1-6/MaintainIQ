import Link from 'next/link';
import { ArrowRight, Home, Mail, Search, Zap, AlertCircle } from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { APP_NAME } from '@/lib/constants';

export const metadata = {
  title: `Page Not Found — ${APP_NAME}`,
  description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-24 px-4 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />

        {/* Decorative blur orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-2xl mx-auto text-center">
          {/* 404 Number */}
          <div className="relative mb-6">
            <div
              className="text-[10rem] sm:text-[14rem] font-black leading-none select-none"
              style={{
                backgroundImage: 'linear-gradient(135deg, hsl(217, 91%, 80%) 0%, hsl(199, 89%, 70%) 40%, hsl(217, 91%, 40%) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                opacity: 0.25,
              }}
            >
              404
            </div>
            {/* Floating icon in the center of "0" */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-2xl gradient-brand shadow-brand-lg flex items-center justify-center animate-float">
                <AlertCircle className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Oops — page not found
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
            The page you're looking for doesn't exist, has been moved, or the URL might be mistyped.
          </p>
          <p className="text-sm text-slate-400 dark:text-slate-500 mb-10">
            If you think this is an error, please{' '}
            <Link href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">contact us</Link>
            {' '}and we'll look into it.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact Support
            </Link>
          </div>

          {/* Helpful links */}
          <div className="glass-card rounded-2xl p-6">
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-5">
              You might be looking for
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { label: 'Features Overview', href: '/features', desc: 'Explore all AssetFlow capabilities', icon: Zap },
                { label: 'Pricing Plans', href: '/pricing', desc: 'Find the plan that fits your team', icon: ArrowRight },
                { label: 'About Us', href: '/about', desc: 'Learn about our team and mission', icon: ArrowRight },
                { label: 'FAQ', href: '/faq', desc: 'Answers to common questions', icon: Search },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={i}
                    href={item.href}
                    className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group text-left"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
                      <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{item.label}</div>
                      <div className="text-xs text-slate-400 truncate">{item.desc}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Brand footnote */}
          <div className="mt-10 flex items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
            <div className="w-6 h-6 rounded-md gradient-brand flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm">{APP_NAME} — Enterprise Asset Management</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
