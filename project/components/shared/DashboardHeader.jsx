'use client';
import { useState } from 'react';
import { Bell, Search, Menu, ChevronDown, Zap } from 'lucide-react';
import Link from 'next/link';
import CommandPalette from './CommandPalette';
import NotificationCenter from './NotificationCenter';
import { APP_NAME } from '@/lib/constants';
import { MOCK_NOTIFICATIONS } from '@/lib/mock-data';

export default function DashboardHeader({ title, onMenuToggle }) {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = MOCK_NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <>
      <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center px-4 sm:px-6 gap-4 shrink-0 sticky top-0 z-30">
        {/* Mobile menu toggle */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-base font-semibold text-slate-900 dark:text-white hidden sm:block truncate">{title}</h1>

        {/* Search */}
        <button
          onClick={() => setCmdOpen(true)}
          className="hidden sm:flex ml-auto items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-sm"
        >
          <Search className="w-4 h-4" />
          <span>Search or press</span>
          <kbd className="px-1.5 py-0.5 rounded text-xs font-mono bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600">
            Ctrl+K
          </kbd>
        </button>

        <div className="flex items-center gap-2 ml-auto sm:ml-0">
          {/* Notifications */}
          <button
            onClick={() => setNotifOpen(true)}
            className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            )}
          </button>

          {/* Avatar */}
          <div className="flex items-center gap-2 pl-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg px-2 py-1.5 transition-colors">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">
              AU
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </div>
        </div>
      </header>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <NotificationCenter open={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  );
}
