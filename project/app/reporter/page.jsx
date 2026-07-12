'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/shared/DashboardLayout';
import {
  Plus, TrendingUp, CheckCircle2, Clock, AlertCircle,
  ChevronRight, Bell, Activity, ArrowRight, Eye, Megaphone,
} from 'lucide-react';

const myReports = [
  { id: 'ISS-0041', title: 'HVAC not cooling in office 3B', asset: 'HVAC Unit B-12', status: 'in_progress', priority: 'critical', created: '2024-03-14', updated: '2h ago' },
  { id: 'ISS-0038', title: 'Elevator door slow closing', asset: 'Elevator #3', status: 'pending', priority: 'medium', created: '2024-03-12', updated: '1d ago' },
  { id: 'ISS-0035', title: 'Flickering lights in conference room', asset: 'Lighting System A', status: 'resolved', priority: 'low', created: '2024-03-08', updated: '3d ago' },
  { id: 'ISS-0031', title: 'Water dispenser not cooling', asset: 'Water Dispenser WD-2', status: 'resolved', priority: 'low', created: '2024-03-05', updated: '5d ago' },
  { id: 'ISS-0028', title: 'Printer paper jam error persistent', asset: 'Printer P-08', status: 'in_progress', priority: 'medium', created: '2024-03-02', updated: '2d ago' },
];

const notificationsData = [
  { id: 1, type: 'update', msg: 'ISS-0041: Technician Mike R. has been assigned and will begin work at 9:00 AM.', time: '1h ago', read: false },
  { id: 2, type: 'resolved', msg: 'ISS-0035: Flickering lights issue has been resolved. Please confirm.', time: '3d ago', read: false },
  { id: 3, type: 'comment', msg: 'ISS-0038: Supervisor added a note — parts ordered, expected 2 days.', time: '1d ago', read: true },
];

const statusMap = {
  in_progress: { label: 'In Progress', cls: 'status-active' },
  pending: { label: 'Open', cls: 'status-pending' },
  resolved: { label: 'Resolved', cls: 'status-resolved' },
  critical: { label: 'Critical', cls: 'status-critical' },
};

const QUICK_ACTIONS = [
  { label: 'Report an Issue', desc: 'Quickly log a new problem', href: '/reporter/issues/new', icon: Plus, gradient: true },
  { label: 'Track My Issues', desc: 'See all your submitted reports', href: '/reporter/issues', icon: Eye, gradient: false },
  { label: 'View Resolved', desc: 'Check resolved issue history', href: '/reporter/issues', icon: CheckCircle2, gradient: false },
];

export default function ReporterDashboard() {
  const [dismissedNotifs, setDismissedNotifs] = useState(new Set());
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }));
  }, []);

  const summary = {
    total: myReports.length,
    open: myReports.filter((r) => r.status === 'pending').length,
    inProgress: myReports.filter((r) => r.status === 'in_progress').length,
    resolved: myReports.filter((r) => r.status === 'resolved').length,
  };

  return (
    <DashboardLayout title="Reporter Dashboard" role="reporter">
      <div className="space-y-6">

        {/* Welcome Header */}
        <div className="gradient-brand rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32" />
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Welcome back, Alex!</h1>
              {today && <p className="text-blue-100 mt-1">{today}</p>}
              <p className="text-blue-200 text-sm mt-2">
                You have <span className="text-white font-semibold">2 open issues</span> and{' '}
                <span className="text-white font-semibold">2 in progress</span>.
              </p>
            </div>
            <Link
              href="/reporter/issues/new"
              className="shrink-0 flex items-center gap-2 bg-white text-blue-600 font-semibold px-5 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-lg shadow-blue-800/20"
            >
              <Plus className="w-4 h-4" />
              Report New Issue
            </Link>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Reports', value: summary.total, icon: Megaphone, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
            { label: 'Open', value: summary.open, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
            { label: 'In Progress', value: summary.inProgress, icon: Activity, color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20' },
            { label: 'Resolved', value: summary.resolved, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card rounded-2xl p-5 card-hover">
                <div className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{stat.value}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Issues */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600" />
                My Recent Reports
              </h2>
              <Link href="/reporter/issues" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View all <ChevronRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-3">
              {myReports.map((issue) => {
                const st = statusMap[issue.status] ?? { label: issue.status, cls: 'status-pending' };
                return (
                  <div key={issue.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-700 hover:bg-blue-50/20 dark:hover:bg-blue-900/10 transition-all group">
                    <div className={`shrink-0 w-2 h-8 rounded-full ${
                      issue.priority === 'critical' ? 'bg-red-500' :
                      issue.priority === 'high' ? 'bg-orange-500' :
                      issue.priority === 'medium' ? 'bg-amber-400' : 'bg-emerald-400'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono text-slate-400">{issue.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${st.cls}`}>{st.label}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-0.5">{issue.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{issue.asset} · {issue.updated}</p>
                    </div>
                    <Link
                      href={`/reporter/issues/${issue.id}`}
                      className="shrink-0 flex items-center gap-1 text-xs text-blue-600 font-medium hover:underline"
                    >
                      Track <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Bell className="w-4 h-4 text-blue-600" />
                Notifications
              </h2>
              <span className="text-xs bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded-full font-medium">
                {notificationsData.filter((n) => !n.read && !dismissedNotifs.has(n.id)).length} new
              </span>
            </div>
            <div className="space-y-3">
              {notificationsData.filter((n) => !dismissedNotifs.has(n.id)).map((notif) => (
                <div
                  key={notif.id}
                  className={`relative p-3 rounded-xl border transition-all ${
                    notif.read
                      ? 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'
                      : 'border-blue-100 dark:border-blue-800/50 bg-blue-50/40 dark:bg-blue-900/10'
                  }`}
                >
                  {!notif.read && (
                    <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-blue-500" />
                  )}
                  <p className="text-xs text-slate-700 dark:text-slate-300 pr-4 leading-relaxed">{notif.msg}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-slate-400">{notif.time}</span>
                    <button
                      onClick={() => setDismissedNotifs((prev) => new Set([...prev, notif.id]))}
                      className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ))}
              {notificationsData.every((n) => dismissedNotifs.has(n.id)) && (
                <div className="text-center py-6 text-slate-400 text-sm">
                  <Bell className="w-8 h-8 mx-auto mb-2 text-slate-200 dark:text-slate-700" />
                  All caught up!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                href={action.href}
                className={`card-hover flex items-center gap-4 p-4 rounded-xl transition-all ${
                  action.gradient
                    ? 'gradient-brand text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${action.gradient ? 'bg-white/20' : 'bg-blue-50 dark:bg-blue-900/20'}`}>
                  <Icon className={`w-5 h-5 ${action.gradient ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`} />
                </div>
                <div>
                  <p className="font-semibold text-sm">{action.label}</p>
                  <p className={`text-xs mt-0.5 ${action.gradient ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>{action.desc}</p>
                </div>
                <ArrowRight className={`w-4 h-4 ml-auto ${action.gradient ? 'text-blue-200' : 'text-slate-300 dark:text-slate-600'}`} />
              </Link>
            );
          })}
        </div>

      </div>
    </DashboardLayout>
  );
}
