'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_CHART_DATA, MOCK_STATS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/constants';
import {
  TrendingUp, TrendingDown, BarChart3, Download, Calendar,
  ArrowUpRight, ArrowDownRight, AlertCircle, CheckCircle2,
  DollarSign, Activity, RefreshCw, FileDown, Filter,
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area,
} from 'recharts';

const DATE_RANGES = [
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'Last 90 Days', value: '90d' },
  { label: 'Custom', value: 'custom' },
];

const CHART_COLORS = {
  open: '#3B82F6',
  resolved: '#10B981',
  critical: '#EF4444',
  planned: '#3B82F6',
  unplanned: '#F59E0B',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-3 shadow-lg text-xs">
      <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-500 capitalize">{entry.name}:</span>
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {typeof entry.value === 'number' && entry.value > 999 ? formatCurrency(entry.value) : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

// Sparkline using styled divs
const Sparkline = ({ data, color }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  return (
    <div className="flex items-end gap-0.5 h-8">
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm opacity-80 transition-all"
          style={{
            height: `${((v - min) / range) * 100}%`,
            minHeight: 2,
            backgroundColor: color,
          }}
        />
      ))}
    </div>
  );
};

const KPICard = ({ icon: Icon, label, value, trend, trendLabel, color, bgColor, sparkData, sparkColor }) => (
  <div className="glass-card rounded-2xl p-5 card-hover animate-in-up">
    <div className="flex items-start justify-between mb-3">
      <div className={`w-10 h-10 rounded-xl ${bgColor} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
        {trend >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {Math.abs(trend)}%
      </span>
    </div>
    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-0.5">{value}</div>
    <div className="text-sm text-slate-500 mb-3">{label}</div>
    <Sparkline data={sparkData} color={sparkColor} />
    <div className="text-xs text-slate-400 mt-2">{trendLabel}</div>
  </div>
);

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('30d');
  const [showCustom, setShowCustom] = useState(false);
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const kpis = [
    {
      icon: AlertCircle, label: 'Total Issues', value: '89',
      trend: -4.5, trendLabel: 'vs previous period',
      color: 'text-red-600', bgColor: 'bg-red-50',
      sparkData: [45, 52, 38, 61, 49, 43, 89],
      sparkColor: '#EF4444',
    },
    {
      icon: CheckCircle2, label: 'Issues Resolved', value: '234',
      trend: 12.3, trendLabel: 'vs previous period',
      color: 'text-emerald-600', bgColor: 'bg-emerald-50',
      sparkData: [38, 48, 45, 55, 58, 52, 234],
      sparkColor: '#10B981',
    },
    {
      icon: DollarSign, label: 'Maintenance Cost', value: formatCurrency(MOCK_STATS.maintenanceCost),
      trend: -8.2, trendLabel: 'vs previous period',
      color: 'text-blue-600', bgColor: 'bg-blue-50',
      sparkData: [16500, 17700, 17000, 21900, 18000, 15300, 20300],
      sparkColor: '#3B82F6',
    },
    {
      icon: Activity, label: 'SLA Compliance', value: `${MOCK_STATS.slaCompliance}%`,
      trend: 1.8, trendLabel: 'vs previous period',
      color: 'text-purple-600', bgColor: 'bg-purple-50',
      sparkData: [88, 91, 90, 89, 93, 92, 94],
      sparkColor: '#8B5CF6',
    },
  ];

  const handleExportPDF = () => {
    window.alert('PDF export initiated — report will download shortly.');
  };

  return (
    <DashboardLayout title="Analytics" role="admin">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Comprehensive performance insights & operational metrics</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {/* Date range picker */}
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1">
            {DATE_RANGES.map((r) => (
              <button
                key={r.value}
                onClick={() => { setDateRange(r.value); setShowCustom(r.value === 'custom'); }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  dateRange === r.value
                    ? 'gradient-brand text-white shadow-brand'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          {showCustom && (
            <div className="flex items-center gap-2">
              <input type="date" value={customStart} onChange={e => setCustomStart(e.target.value)}
                className="text-xs border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              <span className="text-xs text-slate-400">to</span>
              <input type="date" value={customEnd} onChange={e => setCustomEnd(e.target.value)}
                className="text-xs border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
            </div>
          )}
          <button onClick={() => {}} className="flex items-center gap-1.5 px-3 py-2 text-xs text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
          <button onClick={handleExportPDF} className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium gradient-brand text-white rounded-lg shadow-brand hover:opacity-90 transition-opacity">
            <FileDown className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* Row 1: KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {kpis.map((kpi) => <KPICard key={kpi.label} {...kpi} />)}
      </div>

      {/* Row 2: Issues Trend + Asset Health Pie */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        <div className="xl:col-span-2 glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">Issues Trend</h2>
              <p className="text-xs text-slate-400 mt-0.5">Open, resolved, and critical issues over time</p>
            </div>
            <div className="flex items-center gap-3">
              {[
                { key: 'open', label: 'Open', color: CHART_COLORS.open },
                { key: 'resolved', label: 'Resolved', color: CHART_COLORS.resolved },
                { key: 'critical', label: 'Critical', color: CHART_COLORS.critical },
              ].map((l) => (
                <div key={l.key} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="text-xs text-slate-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={MOCK_CHART_DATA.issuesTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradOpen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.open} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={CHART_COLORS.open} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.resolved} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={CHART_COLORS.resolved} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="open" stroke={CHART_COLORS.open} strokeWidth={2.5} fill="url(#gradOpen)" dot={{ r: 4, fill: CHART_COLORS.open }} activeDot={{ r: 6 }} />
              <Area type="monotone" dataKey="resolved" stroke={CHART_COLORS.resolved} strokeWidth={2.5} fill="url(#gradResolved)" dot={{ r: 4, fill: CHART_COLORS.resolved }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="critical" stroke={CHART_COLORS.critical} strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3, fill: CHART_COLORS.critical }} activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="mb-4">
            <h2 className="font-semibold text-slate-900 dark:text-white">Asset Health</h2>
            <p className="text-xs text-slate-400 mt-0.5">Distribution by health tier</p>
          </div>
          <ResponsiveContainer width="100%" height={185}>
            <PieChart>
              <Pie
                data={MOCK_CHART_DATA.assetHealth}
                cx="50%" cy="50%"
                innerRadius={52} outerRadius={80}
                paddingAngle={3} dataKey="value"
              >
                {MOCK_CHART_DATA.assetHealth.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v, n) => [v, n]}
                contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 11 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-1">
            {MOCK_CHART_DATA.assetHealth.map((d) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.fill }} />
                  <span className="text-xs text-slate-500 truncate max-w-[150px]">{d.name}</span>
                </div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Maintenance Cost BarChart */}
      <div className="glass-card rounded-2xl p-5 mb-4">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">Maintenance Cost Analysis</h2>
            <p className="text-xs text-slate-400 mt-0.5">Planned vs. unplanned maintenance costs (USD)</p>
          </div>
          <div className="flex items-center gap-3">
            {[
              { key: 'planned', label: 'Planned', color: CHART_COLORS.planned },
              { key: 'unplanned', label: 'Unplanned', color: CHART_COLORS.unplanned },
            ].map((l) => (
              <div key={l.key} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded" style={{ backgroundColor: l.color }} />
                <span className="text-xs text-slate-500">{l.label}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={MOCK_CHART_DATA.maintenanceCost} margin={{ top: 5, right: 5, left: 0, bottom: 0 }} barGap={4} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="planned" fill={CHART_COLORS.planned} radius={[4, 4, 0, 0]} maxBarSize={36} />
            <Bar dataKey="unplanned" fill={CHART_COLORS.unplanned} radius={[4, 4, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Row 4: Category Breakdown + Technician Performance */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">
        {/* Category Breakdown Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">Category Breakdown</h2>
              <p className="text-xs text-slate-400 mt-0.5">Assets, issues & health by category</p>
            </div>
            <Filter className="w-4 h-4 text-slate-400" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50/80 dark:bg-slate-800/50">
                <tr>
                  {['Category', 'Assets', 'Issues', 'Health Score'].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider py-3 px-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                {MOCK_CHART_DATA.categoryBreakdown.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-slate-700 dark:text-slate-300">{row.category}</td>
                    <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">{row.assets.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        row.issues > 20 ? 'bg-red-50 text-red-700' :
                        row.issues > 10 ? 'bg-amber-50 text-amber-700' :
                        'bg-emerald-50 text-emerald-700'
                      }`}>{row.issues}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 min-w-[60px]">
                          <div
                            className={`h-1.5 rounded-full transition-all ${
                              row.health >= 90 ? 'bg-emerald-500' :
                              row.health >= 70 ? 'bg-blue-500' :
                              row.health >= 50 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${row.health}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 w-8 text-right">{row.health}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Technician Performance Bar Chart */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-semibold text-slate-900 dark:text-white">Technician Performance</h2>
            <p className="text-xs text-slate-400 mt-0.5">Jobs completed this period</p>
          </div>
          <div className="p-5">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={MOCK_CHART_DATA.technicianPerformance}
                layout="vertical"
                margin={{ top: 0, right: 10, left: 60, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} width={60} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="completed" fill="#3B82F6" radius={[0, 4, 4, 0]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {MOCK_CHART_DATA.technicianPerformance.map((t) => (
                <div key={t.name} className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">{t.name}</span>
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <span>{t.avgTime}h avg</span>
                    <span className="flex items-center gap-0.5 text-amber-500 font-semibold">★ {t.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Avg Resolution Time', value: MOCK_STATS.avgResolutionTime, sub: 'per issue', color: 'text-blue-600' },
          { label: 'Asset Utilization', value: `${MOCK_STATS.assetUtilization}%`, sub: 'fleet average', color: 'text-emerald-600' },
          { label: 'Cost Savings', value: formatCurrency(MOCK_STATS.costSavings), sub: 'vs budget', color: 'text-purple-600' },
          { label: 'Active Technicians', value: MOCK_STATS.totalTechnicians, sub: 'on platform', color: 'text-amber-600' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-2xl p-4 text-center card-hover">
            <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
            <div className="text-xs font-medium text-slate-700 dark:text-slate-300">{stat.label}</div>
            <div className="text-xs text-slate-400">{stat.sub}</div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
