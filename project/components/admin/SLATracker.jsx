'use client';

import { MOCK_ISSUES } from '@/lib/mock-data';
import { CheckCircle, AlertTriangle, XCircle, Clock, TrendingUp } from 'lucide-react';
import {
  LineChart, Line, ResponsiveContainer, Tooltip,
  XAxis, YAxis,
} from 'recharts';

const SLA_TREND = [
  { day: 'Mon', compliance: 91 },
  { day: 'Tue', compliance: 88 },
  { day: 'Wed', compliance: 93 },
  { day: 'Thu', compliance: 90 },
  { day: 'Fri', compliance: 95 },
  { day: 'Sat', compliance: 97 },
  { day: 'Sun', compliance: 94 },
];

export default function SLATracker({ issues = MOCK_ISSUES }) {
  const onTrack = issues.filter((i) => i.slaStatus === 'on_track').length;
  const atRisk = issues.filter((i) => i.slaStatus === 'at_risk').length;
  const breached = issues.filter((i) => i.slaStatus === 'breached').length;
  const resolved = issues.filter((i) => i.slaStatus === 'resolved').length;
  const total = issues.length;
  const compliance = total > 0 ? Math.round(((onTrack + resolved) / total) * 100) : 0;

  const bars = [
    { label: 'On Track', count: onTrack, color: 'bg-emerald-500', icon: CheckCircle, iconColor: 'text-emerald-500', textColor: 'text-emerald-700' },
    { label: 'At Risk', count: atRisk, color: 'bg-amber-500', icon: AlertTriangle, iconColor: 'text-amber-500', textColor: 'text-amber-700' },
    { label: 'Breached', count: breached, color: 'bg-red-500', icon: XCircle, iconColor: 'text-red-500', textColor: 'text-red-700' },
    { label: 'Resolved', count: resolved, color: 'bg-blue-500', icon: CheckCircle, iconColor: 'text-blue-500', textColor: 'text-blue-700' },
  ];

  const responseComparisons = [
    { priority: 'Critical', target: 4, actual: 3.2, unit: 'h' },
    { priority: 'High', target: 24, actual: 18.5, unit: 'h' },
    { priority: 'Medium', target: 72, actual: 64.0, unit: 'h' },
    { priority: 'Low', target: 168, actual: 142, unit: 'h' },
  ];

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-500" /> SLA Compliance
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Service level agreement tracking</p>
        </div>
        <div className="text-right">
          <div className={`text-3xl font-bold ${compliance >= 90 ? 'text-emerald-600' : compliance >= 75 ? 'text-amber-600' : 'text-red-600'}`}>
            {compliance}%
          </div>
          <div className="flex items-center gap-1 justify-end mt-0.5">
            <TrendingUp className="w-3 h-3 text-emerald-500" />
            <span className="text-xs text-emerald-600 font-medium">+1.8% this week</span>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <div className="flex h-3 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-700">
          <div className="bg-emerald-500 transition-all duration-700" style={{ width: `${((onTrack + resolved) / Math.max(total, 1)) * 100}%` }} />
          <div className="bg-amber-500 transition-all duration-700" style={{ width: `${(atRisk / Math.max(total, 1)) * 100}%` }} />
          <div className="bg-red-500 transition-all duration-700" style={{ width: `${(breached / Math.max(total, 1)) * 100}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-5">
        {bars.map((b) => {
          const BIcon = b.icon;
          return (
            <div key={b.label} className="flex items-center gap-2.5 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <BIcon className={`w-4 h-4 flex-shrink-0 ${b.iconColor}`} />
              <div className="min-w-0">
                <div className="text-xs text-slate-500">{b.label}</div>
                <div className={`text-base font-bold ${b.textColor}`}>{b.count}</div>
              </div>
              <div className="ml-auto h-8 w-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className={`${b.color} rounded-full w-full transition-all duration-500`}
                  style={{ height: `${(b.count / Math.max(total, 1)) * 100}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-5">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-3">Response Time vs Target</p>
        <div className="space-y-2.5">
          {responseComparisons.map((r) => {
            const pct = Math.min((r.actual / r.target) * 100, 100);
            const onTime = r.actual <= r.target;
            return (
              <div key={r.priority}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">{r.priority}</span>
                  <div className="flex items-center gap-2 text-xs">
                    <span className={`font-semibold ${onTime ? 'text-emerald-600' : 'text-red-600'}`}>{r.actual}{r.unit}</span>
                    <span className="text-slate-400">/ {r.target}{r.unit} target</span>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${onTime ? 'bg-emerald-500' : 'bg-red-500'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-2">7-Day Compliance Trend</p>
        <ResponsiveContainer width="100%" height={70}>
          <LineChart data={SLA_TREND} margin={{ top: 2, right: 4, left: -30, bottom: 0 }}>
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis domain={[80, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip
              formatter={(v) => [`${v}%`, 'Compliance']}
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', fontSize: 11 }}
            />
            <Line type="monotone" dataKey="compliance" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3, fill: '#3B82F6' }} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
