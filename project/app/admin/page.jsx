'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import {
  MOCK_STATS, MOCK_ISSUES, MOCK_TECHNICIANS, MOCK_CHART_DATA,
  MOCK_AUDIT_LOGS, MOCK_MAINTENANCE_SCHEDULE, PRIORITY_CONFIG, STATUS_CONFIG,
} from '@/lib/mock-data';
import { formatCurrency, formatDate, timeAgo, getHealthLabel, HEALTH_SCORE_COLORS } from '@/lib/constants';
import {
  Package, AlertCircle, CheckCircle2, TrendingUp, TrendingDown,
  Activity, Plus, FileText, Calendar, QrCode, BarChart3, Download,
  Wrench, Zap, Clock, User, ChevronRight, ArrowUpRight, ArrowDownRight,
  Shield, Star, AlertTriangle, Bell, Target,
} from 'lucide-react';
import Link from 'next/link';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const KPICard = ({ icon: Icon, label, value, trend, trendLabel, color, bgColor }) => (
  <div className="glass-card rounded-2xl p-5 card-hover">
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
        {trend >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {Math.abs(trend)}%
      </span>
    </div>
    <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{value}</div>
    <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
    <div className="text-xs text-slate-400 mt-1">{trendLabel}</div>
  </div>
);

const PriorityBadge = ({ priority }) => {
  const cfg = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.low;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold priority-${priority}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const map = {
    open: 'status-pending',
    in_progress: 'status-maintenance',
    resolved: 'status-resolved',
    active: 'status-active',
    critical: 'status-critical',
    maintenance: 'status-maintenance',
  };
  const labels = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved', active: 'Active', critical: 'Critical', maintenance: 'Maintenance' };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${map[status] || 'status-pending'}`}>
      {labels[status] || status}
    </span>
  );
};

const HEALTH_COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'];

const RECENT_ACTIVITY = [
  { id: 1, icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50', text: 'Critical issue reported on HVAC Roof Unit D7', time: '5m ago' },
  { id: 2, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50', text: 'Issue ISS-006 resolved by Tom Brady', time: '3h ago' },
  { id: 3, icon: Wrench, color: 'text-amber-500', bg: 'bg-amber-50', text: 'CNC Machine B3 moved to maintenance', time: '5h ago' },
  { id: 4, icon: Package, color: 'text-blue-500', bg: 'bg-blue-50', text: 'New asset Electric Generator G3 added', time: '1d ago' },
  { id: 5, icon: User, color: 'text-purple-500', bg: 'bg-purple-50', text: 'James Lee assigned to conveyor belt issue', time: '2d ago' },
];

const QUICK_ACTIONS = [
  { icon: Plus, label: 'Add Asset', color: 'gradient-brand text-white', href: '#' },
  { icon: AlertCircle, label: 'Report Issue', color: 'bg-red-50 text-red-700 border border-red-100', href: '#' },
  { icon: Calendar, label: 'Schedule Maintenance', color: 'bg-amber-50 text-amber-700 border border-amber-100', href: '#' },
  { icon: QrCode, label: 'Generate QR', color: 'bg-purple-50 text-purple-700 border border-purple-100', href: '#' },
  { icon: BarChart3, label: 'View Reports', color: 'bg-blue-50 text-blue-700 border border-blue-100', href: '#' },
  { icon: Download, label: 'Export Data', color: 'bg-slate-50 text-slate-700 border border-slate-100', href: '#' },
];

export default function AdminDashboard() {
  const [activeHealthIndex, setActiveHealthIndex] = useState(null);

  const healthTiers = [
    { label: 'Excellent', range: '90–100', count: 412, color: '#10B981', textColor: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Good', range: '70–89', count: 378, color: '#3B82F6', textColor: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Fair', range: '50–69', count: 289, color: '#F59E0B', textColor: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Poor', range: '< 50', count: 205, color: '#EF4444', textColor: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <DashboardLayout title="Admin Dashboard" role="admin">
      {/* Welcome bar */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, Admin 👋</h1>
          <p className="text-slate-500 text-sm mt-0.5">Here's what's happening across your facilities today.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Last updated: just now</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <KPICard icon={Package} label="Total Assets" value="1,284" trend={3.2} trendLabel="vs last month" color="text-blue-600" bgColor="bg-blue-50" />
        <KPICard icon={Activity} label="Active Assets" value="1,102" trend={1.8} trendLabel="86% utilization" color="text-emerald-600" bgColor="bg-emerald-50" />
        <KPICard icon={AlertCircle} label="Open Issues" value="89" trend={-4.5} trendLabel="12 new today" color="text-amber-600" bgColor="bg-amber-50" />
        <KPICard icon={Zap} label="Critical Issues" value="12" trend={-2.1} trendLabel="vs yesterday" color="text-red-600" bgColor="bg-red-50" />
      </div>

      {/* Row 2: Health + Issues Table */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        {/* Asset Health Summary */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 dark:text-white">Asset Health Summary</h2>
            <span className="text-xs text-slate-400">1,284 total</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-36 h-36 flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MOCK_CHART_DATA.assetHealth}
                    cx="50%"
                    cy="50%"
                    innerRadius={38}
                    outerRadius={64}
                    paddingAngle={2}
                    dataKey="value"
                    onMouseEnter={(_, i) => setActiveHealthIndex(i)}
                    onMouseLeave={() => setActiveHealthIndex(null)}
                  >
                    {MOCK_CHART_DATA.assetHealth.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} opacity={activeHealthIndex === null || activeHealthIndex === i ? 1 : 0.4} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => [v, 'Assets']}
                    contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2.5">
              {healthTiers.map((t) => (
                <div key={t.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                    <span className="text-xs text-slate-600 dark:text-slate-400">{t.label}</span>
                    <span className="text-xs text-slate-400">{t.range}</span>
                  </div>
                  <span className={`text-sm font-bold ${t.textColor}`}>{t.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Issues */}
        <div className="xl:col-span-2 glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent Issues</h2>
            <Link href="/admin/issues" className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View all <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <th className="text-left text-xs font-medium text-slate-400 pb-3 pr-3">ID</th>
                  <th className="text-left text-xs font-medium text-slate-400 pb-3 pr-3">Asset</th>
                  <th className="text-left text-xs font-medium text-slate-400 pb-3 pr-3">Priority</th>
                  <th className="text-left text-xs font-medium text-slate-400 pb-3 pr-3">Status</th>
                  <th className="text-left text-xs font-medium text-slate-400 pb-3 pr-3">Assignee</th>
                  <th className="text-left text-xs font-medium text-slate-400 pb-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                {MOCK_ISSUES.slice(0, 5).map((issue) => (
                  <tr key={issue.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 pr-3">
                      <span className="text-xs font-mono text-blue-600 font-semibold">{issue.id}</span>
                    </td>
                    <td className="py-3 pr-3 max-w-[140px]">
                      <div className="truncate text-xs text-slate-600 dark:text-slate-400">{issue.assetName}</div>
                    </td>
                    <td className="py-3 pr-3"><PriorityBadge priority={issue.priority} /></td>
                    <td className="py-3 pr-3"><StatusBadge status={issue.status} /></td>
                    <td className="py-3 pr-3">
                      <span className="text-xs text-slate-500">{issue.assignedTo || '—'}</span>
                    </td>
                    <td className="py-3">
                      <span className="text-xs text-slate-400">{timeAgo(issue.createdAt)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Row 3: Activity + Quick Actions + SLA */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        {/* Recent Activity */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent Activity</h2>
            <Bell className="w-4 h-4 text-slate-400" />
          </div>
          <div className="space-y-3">
            {RECENT_ACTIVITY.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.text}</p>
                  <span className="text-xs text-slate-400">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card rounded-2xl p-5">
          <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.label}
                className={`flex flex-col items-center justify-center gap-2 p-3 rounded-xl text-xs font-semibold transition-all hover:scale-[1.03] active:scale-[0.98] ${action.color}`}
              >
                <action.icon className="w-5 h-5" />
                {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* SLA Compliance + Technicians */}
        <div className="space-y-4">
          {/* SLA */}
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-slate-900 dark:text-white">SLA Compliance</h2>
              <Target className="w-4 h-4 text-slate-400" />
            </div>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">94.2</span>
              <span className="text-lg text-slate-400 mb-1">%</span>
              <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium mb-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> +1.8%
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5 mb-3">
              <div className="gradient-brand h-2.5 rounded-full transition-all" style={{ width: '94.2%' }} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-2">
                <div className="text-sm font-bold text-emerald-700">78</div>
                <div className="text-xs text-slate-500">On Track</div>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-2">
                <div className="text-sm font-bold text-amber-700">7</div>
                <div className="text-xs text-slate-500">At Risk</div>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-2">
                <div className="text-sm font-bold text-red-700">4</div>
                <div className="text-xs text-slate-500">Breached</div>
              </div>
            </div>
          </div>

          {/* Top Technicians */}
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-slate-900 dark:text-white">Top Technicians</h2>
              <Link href="/admin/technicians" className="text-xs text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              {MOCK_TECHNICIANS.slice(0, 3).map((tech) => (
                <div key={tech.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full gradient-brand flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {tech.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">{tech.name}</span>
                      <span className="text-xs text-amber-500 font-semibold flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {tech.rating}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                      <div
                        className="gradient-brand h-1.5 rounded-full"
                        style={{ width: `${Math.min(100, (tech.completedJobs / 220) * 100)}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0">{tech.completedJobs}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Maintenance Schedule mini */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-900 dark:text-white">Upcoming Maintenance</h2>
          <Link href="/admin/maintenance" className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
            View schedule <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                {['Asset', 'Type', 'Scheduled', 'Assigned To', 'Est. Cost'].map((h) => (
                  <th key={h} className="text-left text-xs font-medium text-slate-400 pb-3 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {MOCK_MAINTENANCE_SCHEDULE.map((ms) => (
                <tr key={ms.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 pr-4">
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300">{ms.assetName}</div>
                    <div className="text-xs text-slate-400">{ms.assetId}</div>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      ms.type === 'Preventive' ? 'bg-blue-50 text-blue-700' :
                      ms.type === 'Inspection' ? 'bg-purple-50 text-purple-700' :
                      'bg-amber-50 text-amber-700'
                    }`}>{ms.type}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {formatDate(ms.scheduledDate)}
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-xs text-slate-600 dark:text-slate-400">{ms.assignedTo}</span>
                  </td>
                  <td className="py-3">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{formatCurrency(ms.estimatedCost)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
