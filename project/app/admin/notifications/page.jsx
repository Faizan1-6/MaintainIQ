'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_NOTIFICATIONS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import {
  Bell, AlertTriangle, Info, CheckCircle2, XCircle,
  Check, Trash2, Eye, EyeOff, Settings, Filter,
  AlertCircle, BellOff, BellRing,
} from 'lucide-react';

const TYPE_CONFIG = {
  critical: {
    icon: AlertCircle,
    iconClass: 'text-red-600',
    bgClass: 'bg-red-50 dark:bg-red-900/20',
    borderClass: 'border-red-200 dark:border-red-700',
    badge: 'bg-red-100 text-red-700',
    dot: 'bg-red-500',
    label: 'Critical',
  },
  warning: {
    icon: AlertTriangle,
    iconClass: 'text-amber-600',
    bgClass: 'bg-amber-50 dark:bg-amber-900/20',
    borderClass: 'border-amber-200 dark:border-amber-700',
    badge: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-500',
    label: 'Warning',
  },
  info: {
    icon: Info,
    iconClass: 'text-blue-600',
    bgClass: 'bg-blue-50 dark:bg-blue-900/20',
    borderClass: 'border-blue-200 dark:border-blue-700',
    badge: 'bg-blue-100 text-blue-700',
    dot: 'bg-blue-500',
    label: 'Info',
  },
  success: {
    icon: CheckCircle2,
    iconClass: 'text-emerald-600',
    bgClass: 'bg-emerald-50 dark:bg-emerald-900/20',
    borderClass: 'border-emerald-200 dark:border-emerald-700',
    badge: 'bg-emerald-100 text-emerald-700',
    dot: 'bg-emerald-500',
    label: 'Success',
  },
};

const FILTER_TYPES = ['all', 'critical', 'warning', 'info', 'success'];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [typeFilter, setTypeFilter] = useState('all');
  const [readFilter, setReadFilter] = useState('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const filtered = notifications.filter(n => {
    const matchType = typeFilter === 'all' || n.type === typeFilter;
    const matchRead = readFilter === 'all' || (readFilter === 'unread' ? !n.read : n.read);
    return matchType && matchRead;
  });

  function markRead(id) {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }

  function markUnread(id) {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: false } : n));
  }

  function deleteNotification(id) {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }

  function markAllRead() {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }

  function clearAll() {
    setNotifications([]);
  }

  const typeCounts = FILTER_TYPES.reduce((acc, t) => {
    acc[t] = t === 'all' ? notifications.length : notifications.filter(n => n.type === t).length;
    return acc;
  }, {});

  return (
    <DashboardLayout title="Notifications" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            Notifications
            {unreadCount > 0 && (
              <span className="text-sm bg-red-500 text-white px-2 py-0.5 rounded-full font-semibold">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            {unreadCount} unread · {notifications.length} total
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" className="gap-1.5 text-xs" onClick={markAllRead}>
              <Check className="w-3.5 h-3.5" /> Mark All Read
            </Button>
          )}
          <Button variant="outline" size="sm" className="gap-1.5 text-xs text-slate-500" onClick={clearAll}>
            <Trash2 className="w-3.5 h-3.5" /> Clear All
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 text-xs">
            <Settings className="w-3.5 h-3.5" /> Settings
          </Button>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        <div className="flex gap-1 flex-wrap">
          {FILTER_TYPES.map(t => {
            const conf = t === 'all' ? null : TYPE_CONFIG[t];
            return (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  typeFilter === t
                    ? 'gradient-brand text-white shadow-brand'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {conf && <span className={`w-1.5 h-1.5 rounded-full ${conf.dot}`} />}
                {t.charAt(0).toUpperCase() + t.slice(1)}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${typeFilter === t ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-600'}`}>
                  {typeCounts[t]}
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex gap-1 ml-auto">
          {['all', 'unread', 'read'].map(f => (
            <button
              key={f}
              onClick={() => setReadFilter(f)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                readFilter === f
                  ? 'bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <BellOff className="w-7 h-7 text-slate-400" />
            </div>
            <h3 className="font-semibold text-slate-700 dark:text-slate-200 mb-1">No notifications</h3>
            <p className="text-sm text-slate-400 dark:text-slate-500">
              {typeFilter !== 'all' || readFilter !== 'all'
                ? 'No notifications match your current filters.'
                : "You're all caught up! No notifications to show."}
            </p>
            {(typeFilter !== 'all' || readFilter !== 'all') && (
              <button
                onClick={() => { setTypeFilter('all'); setReadFilter('all'); }}
                className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          filtered.map(notif => {
            const conf = TYPE_CONFIG[notif.type] || TYPE_CONFIG.info;
            const Icon = conf.icon;
            return (
              <div
                key={notif.id}
                className={`flex items-start gap-3 p-4 rounded-xl border transition-all ${
                  !notif.read
                    ? `${conf.bgClass} ${conf.borderClass}`
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {/* Unread dot */}
                <div className="flex-shrink-0 mt-0.5 relative">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    !notif.read ? conf.bgClass : 'bg-slate-100 dark:bg-slate-700'
                  }`}>
                    <Icon className={`w-4 h-4 ${!notif.read ? conf.iconClass : 'text-slate-400'}`} />
                  </div>
                  {!notif.read && (
                    <div className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-800 ${conf.dot}`} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className={`text-sm font-semibold ${!notif.read ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'}`}>
                          {notif.title}
                        </h4>
                        <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${conf.badge}`}>
                          {conf.label}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{notif.message}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{notif.time}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-1 flex-shrink-0">
                  <button
                    onClick={() => notif.read ? markUnread(notif.id) : markRead(notif.id)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-600 transition-colors"
                    title={notif.read ? 'Mark as unread' : 'Mark as read'}
                  >
                    {notif.read ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => deleteNotification(notif.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Notification Settings Link */}
      {notifications.length > 0 && (
        <div className="mt-6 text-center">
          <button className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <Settings className="w-4 h-4" />
            Manage notification preferences
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}
