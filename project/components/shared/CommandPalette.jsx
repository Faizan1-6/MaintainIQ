'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Package, AlertCircle, Users, BarChart3, Settings, ArrowRight, Wrench, QrCode } from 'lucide-react';

const COMMANDS = [
  { id: 1, label: 'View All Assets', icon: Package, href: '/admin/assets', category: 'Navigation' },
  { id: 2, label: 'Open Issues', icon: AlertCircle, href: '/admin/issues', category: 'Navigation' },
  { id: 3, label: 'Technicians', icon: Users, href: '/admin/technicians', category: 'Navigation' },
  { id: 4, label: 'Analytics Dashboard', icon: BarChart3, href: '/admin/analytics', category: 'Navigation' },
  { id: 5, label: 'Settings', icon: Settings, href: '/admin/settings', category: 'Navigation' },
  { id: 6, label: 'QR Management', icon: QrCode, href: '/admin/assets/qr', category: 'Navigation' },
  { id: 7, label: 'Schedule Maintenance', icon: Wrench, href: '/admin/maintenance', category: 'Actions' },
  { id: 8, label: 'Report New Issue', icon: AlertCircle, href: '/reporter/issues/new', category: 'Actions' },
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const router = useRouter();

  const filtered = COMMANDS.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const grouped = filtered.reduce((acc, cmd) => {
    if (!acc[cmd.category]) acc[cmd.category] = [];
    acc[cmd.category].push(cmd);
    return acc;
  }, {});

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl glass-card rounded-2xl overflow-hidden shadow-2xl animate-in-up">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-700">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search commands, assets, issues..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
          />
          <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 rounded text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto py-2 scrollbar-thin">
          {Object.keys(grouped).length === 0 ? (
            <p className="text-center text-sm text-slate-500 py-8">No results found</p>
          ) : (
            Object.entries(grouped).map(([category, items]) => (
              <div key={category}>
                <p className="px-4 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">{category}</p>
                {items.map(cmd => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => { router.push(cmd.href); onClose(); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center transition-colors">
                        <Icon className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                      </div>
                      <span className="flex-1 text-left text-sm text-slate-700 dark:text-slate-300">{cmd.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-700 flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5"><kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">Enter</kbd> to select</span>
          <span className="flex items-center gap-1.5"><kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">Esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}
