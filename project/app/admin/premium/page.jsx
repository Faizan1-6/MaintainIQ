'use client';

import { useState, useEffect, useMemo } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ASSETS, MOCK_ISSUES, MOCK_MAINTENANCE_SCHEDULE } from '@/lib/mock-data';
import { formatCurrency, formatDate, getHealthLabel, HEALTH_SCORE_COLORS } from '@/lib/constants';
import AssetHealthScore from '@/components/admin/AssetHealthScore';
import PredictiveMaintenance from '@/components/admin/PredictiveMaintenance';
import SLATracker from '@/components/admin/SLATracker';
import MaintenanceCalendar from '@/components/admin/MaintenanceCalendar';
import {
  Star, Zap, Brain, Clock, Calendar, Shield, DollarSign,
  Building2, AlertTriangle, CheckCircle, RefreshCw, Wifi, WifiOff,
  Lightbulb, TrendingUp, ArrowRight, Bell, Timer, XCircle,
  Wrench, Package, BarChart3,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

// Deterministic health trend values keyed by asset id
const HEALTH_TRENDS = {
  'AST-001': 2.4, 'AST-002': -3.1, 'AST-003': 1.8,
  'AST-004': -5.2, 'AST-005': 0.6, 'AST-006': 1.2,
  'AST-007': 0.8, 'AST-008': -2.3,
};

// Deterministic cost values keyed by asset id
const ASSET_COSTS = {
  'AST-001': 5400, 'AST-002': 8200, 'AST-003': 3100,
  'AST-004': 7600, 'AST-005': 4300, 'AST-006': 2800,
  'AST-007': 6100, 'AST-008': 4700,
};

const ASSET_HEALTH_DATA = MOCK_ASSETS.map((a) => ({
  id: a.id,
  name: a.name,
  score: a.healthScore,
  trend: HEALTH_TRENDS[a.id] ?? 0,
  factors: [
    { name: 'Uptime', value: Math.min(100, a.healthScore + 5) },
    { name: 'Maintenance Compliance', value: Math.min(100, Math.max(0, a.healthScore - 5)) },
    { name: 'Age Factor', value: Math.min(100, a.healthScore + 2) },
    { name: 'Usage Load', value: Math.min(100, Math.max(0, a.healthScore - 8)) },
    { name: 'Incident Rate', value: Math.min(100, a.healthScore + 3) },
  ],
}));

const COST_PER_ASSET = MOCK_ASSETS.map((a) => ({
  name: a.name.length > 20 ? a.name.substring(0, 20) + '…' : a.name,
  cost: ASSET_COSTS[a.id] ?? 3000,
})).sort((a, b) => b.cost - a.cost).slice(0, 8);

const DEPARTMENTS_HEATMAP = [
  { name: 'Manufacturing', risk: 4, assets: 312, issues: 28 },
  { name: 'Production', risk: 3, assets: 187, issues: 23 },
  { name: 'Logistics', risk: 1, assets: 94, issues: 8 },
  { name: 'Facilities', risk: 4, assets: 110, issues: 19 },
  { name: 'IT', risk: 1, assets: 203, issues: 6 },
  { name: 'Safety', risk: 1, assets: 89, issues: 3 },
  { name: 'Engineering', risk: 2, assets: 145, issues: 12 },
  { name: 'Operations', risk: 3, assets: 98, issues: 15 },
  { name: 'Quality', risk: 2, assets: 66, issues: 9 },
];

const RISK_HEAT = {
  1: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-800 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-800', label: 'Low' },
  2: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-800 dark:text-blue-300', border: 'border-blue-200 dark:border-blue-800', label: 'Moderate' },
  3: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-800 dark:text-amber-300', border: 'border-amber-200 dark:border-amber-800', label: 'Elevated' },
  4: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-800 dark:text-red-300', border: 'border-red-200 dark:border-red-800', label: 'High' },
};

const EMERGENCY_ISSUES = MOCK_ISSUES.filter((i) => i.priority === 'critical' || i.slaStatus === 'breached');

const PREDICTIVE_ASSETS = [
  {
    id: 'AST-004', name: 'HVAC Roof Unit D7', nextFailureDays: 12, confidence: 87, riskLevel: 'critical',
    riskEvents: [
      { date: '2025-01-20', event: 'Refrigerant leak progression', severity: 'critical' },
      { date: '2025-01-28', event: 'Compressor failure likelihood', severity: 'high' },
      { date: '2025-02-05', event: 'Full system shutdown risk', severity: 'critical' },
    ],
    recommendations: [
      { icon: Wrench, text: 'Schedule refrigerant recharge within 7 days', urgent: true },
      { icon: CheckCircle, text: 'Inspect condenser coils and clean fins', urgent: false },
      { icon: TrendingUp, text: 'Install vibration sensor for early detection', urgent: false },
    ],
  },
  {
    id: 'AST-002', name: 'CNC Milling Machine B3', nextFailureDays: 28, confidence: 73, riskLevel: 'high',
    riskEvents: [
      { date: '2025-02-05', event: 'Spindle bearing wear threshold', severity: 'high' },
      { date: '2025-02-18', event: 'Coolant system pressure drop', severity: 'medium' },
      { date: '2025-03-01', event: 'Control board overheating risk', severity: 'high' },
    ],
    recommendations: [
      { icon: Wrench, text: 'Replace spindle bearings before next production run', urgent: true },
      { icon: CheckCircle, text: 'Flush and refill coolant system', urgent: false },
      { icon: TrendingUp, text: 'Schedule full calibration after repairs', urgent: false },
    ],
  },
  {
    id: 'AST-008', name: 'Electric Generator G3', nextFailureDays: 45, confidence: 61, riskLevel: 'medium',
    riskEvents: [
      { date: '2025-02-22', event: 'Battery bank capacity degradation', severity: 'medium' },
      { date: '2025-03-10', event: 'AVR voltage regulator drift', severity: 'medium' },
      { date: '2025-03-25', event: 'Transfer switch contacts worn', severity: 'high' },
    ],
    recommendations: [
      { icon: Wrench, text: 'Test load capacity and replace if below 80%', urgent: false },
      { icon: CheckCircle, text: 'Calibrate AVR to manufacturer specs', urgent: false },
      { icon: TrendingUp, text: 'Schedule full electrical inspection', urgent: false },
    ],
  },
];

const AI_RECOMMENDATIONS = [
  {
    id: 1, title: 'Consolidate HVAC Maintenance Windows',
    description: 'AI detected 3 HVAC units due for maintenance within 2 weeks. Combining saves ~$1,200 in technician costs.',
    icon: Brain, impact: 'Cost Saving', saving: '$1,200', color: 'blue',
  },
  {
    id: 2, title: 'Predictive Part Pre-ordering',
    description: 'Based on failure patterns, order CNC spindle bearings now — 6 week lead time vs. 3-day critical need.',
    icon: Package, impact: 'Risk Reduction', saving: '$4,500', color: 'purple',
  },
  {
    id: 3, title: 'Technician Schedule Optimization',
    description: 'Reassigning Mike Torres to Building D reduces travel time by 40% and can close 2 open issues today.',
    icon: TrendingUp, impact: 'Efficiency', saving: '4h saved', color: 'emerald',
  },
  {
    id: 4, title: 'Generator Load Testing Due',
    description: 'Generator G3 has not had a load test in 214 days. Monthly testing prevents 89% of unexpected failures.',
    icon: Zap, impact: 'Reliability', saving: 'High priority', color: 'amber',
  },
];

const COLOR_MAP = {
  blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600', border: 'border-blue-100 dark:border-blue-800', badge: 'bg-blue-100 text-blue-700' },
  purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-600', border: 'border-purple-100 dark:border-purple-800', badge: 'bg-purple-100 text-purple-700' },
  emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600', border: 'border-emerald-100 dark:border-emerald-800', badge: 'bg-emerald-100 text-emerald-700' },
  amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600', border: 'border-amber-100 dark:border-amber-800', badge: 'bg-amber-100 text-amber-700' },
};

const SectionHeader = ({ icon: Icon, title, subtitle, badge }) => (
  <div className="flex items-start justify-between mb-5">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center shadow-brand flex-shrink-0">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
    {badge && (
      <span className="flex items-center gap-1 px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs font-semibold rounded-full border border-blue-100 dark:border-blue-800">
        <Star className="w-3 h-3" /> {badge}
      </span>
    )}
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-3 shadow-lg text-xs">
      <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">{label}</p>
      <p className="text-blue-600 font-semibold">{formatCurrency(payload[0].value)}</p>
    </div>
  );
};

export default function PremiumPage() {
  const [syncStatus, setSyncStatus] = useState('synced');
  const [lastSync, setLastSync] = useState(null);
  const [pendingChanges, setPendingChanges] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);
  const [dismissedRecs, setDismissedRecs] = useState([]);
  const [escalated, setEscalated] = useState([]);
  const [now, setNow] = useState(null);

  // Set client-only date values after mount to avoid hydration mismatch
  useEffect(() => {
    const currentNow = new Date();
    setNow(currentNow);
    setLastSync(currentNow);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setSyncStatus('offline');
      setPendingChanges(3);
    }, 8000);
    return () => clearTimeout(t);
  }, []);

  const handleSync = () => {
    setIsSyncing(true);
    setSyncStatus('syncing');
    setTimeout(() => {
      setIsSyncing(false);
      setSyncStatus('synced');
      setLastSync(new Date());
      setPendingChanges(0);
    }, 2000);
  };

  // Warranty countdown computed client-side only
  const warrantyAssets = useMemo(() => {
    if (!now) return [];
    return MOCK_ASSETS
      .map((a) => {
        const expiry = new Date(a.warrantyExpiry);
        const daysLeft = Math.round((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        return { ...a, daysLeft };
      })
      .filter((a) => a.daysLeft <= 365 && a.daysLeft >= -365)
      .sort((a, b) => a.daysLeft - b.daysLeft);
  }, [now]);

  // Emergency issue elapsed hours computed client-side only
  const emergencyWithElapsed = useMemo(() => {
    if (!now) return EMERGENCY_ISSUES.map((i) => ({ ...i, elapsedH: 0 }));
    return EMERGENCY_ISSUES.map((issue) => {
      const created = new Date(issue.createdAt);
      const elapsedH = Math.round((now.getTime() - created.getTime()) / (1000 * 60 * 60));
      return { ...issue, elapsedH };
    });
  }, [now]);

  const totalCost = COST_PER_ASSET.reduce((s, a) => s + a.cost, 0);

  return (
    <DashboardLayout title="Premium Features" role="admin">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="flex items-center gap-1.5 px-3 py-1 gradient-brand text-white text-xs font-bold rounded-full shadow-brand">
            <Star className="w-3.5 h-3.5" /> PREMIUM
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 bg-purple-600 text-white text-xs font-bold rounded-full">
            <Zap className="w-3.5 h-3.5" /> ENTERPRISE
          </span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Premium &amp; Enterprise Features</h1>
        <p className="text-slate-500 mt-1">Advanced intelligence and operational tools for enterprise asset management</p>
      </div>

      {/* ─── Section 1: Asset Health Score Dashboard ─────────────── */}
      <section className="mb-10">
        <SectionHeader icon={BarChart3} title="Asset Health Score Dashboard" subtitle="Real-time health monitoring across all assets" badge="Premium" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {ASSET_HEALTH_DATA.map((asset) => (
            <div key={asset.id}>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 truncate">{asset.name}</p>
              <AssetHealthScore score={asset.score} trend={asset.trend} factors={asset.factors} />
            </div>
          ))}
        </div>
      </section>

      {/* ─── Section 2: Predictive Maintenance ─────────────────────── */}
      <section className="mb-10">
        <SectionHeader icon={Brain} title="Predictive Maintenance" subtitle="AI-powered failure predictions for at-risk assets" badge="AI-Powered" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {PREDICTIVE_ASSETS.map((asset) => (
            <PredictiveMaintenance key={asset.id} asset={asset} />
          ))}
        </div>
      </section>

      {/* ─── Section 3: SLA Tracking Panel ─────────────────────────── */}
      <section className="mb-10">
        <SectionHeader icon={Clock} title="SLA Tracking Panel" subtitle="Service level agreement compliance overview" badge="Premium" />
        <div className="max-w-2xl">
          <SLATracker issues={MOCK_ISSUES} />
        </div>
      </section>

      {/* ─── Section 4: Maintenance Calendar ───────────────────────── */}
      <section className="mb-10">
        <SectionHeader icon={Calendar} title="Maintenance Calendar" subtitle="Visual schedule of all planned maintenance events" badge="Premium" />
        <MaintenanceCalendar events={MOCK_MAINTENANCE_SCHEDULE} />
      </section>

      {/* ─── Section 5: Cost per Asset Dashboard ───────────────────── */}
      <section className="mb-10">
        <SectionHeader icon={DollarSign} title="Cost per Asset Dashboard" subtitle="Top assets by total maintenance expenditure" badge="Enterprise" />
        <div className="glass-card rounded-2xl p-5">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={COST_PER_ASSET} margin={{ top: 5, right: 10, left: 10, bottom: 60 }} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} angle={-35} textAnchor="end" interval={0} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="cost" fill="#3B82F6" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs text-slate-500">Total shown</span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{formatCurrency(totalCost)}</span>
          </div>
        </div>
      </section>

      {/* ─── Section 6: Department Heatmap ─────────────────────────── */}
      <section className="mb-10">
        <SectionHeader icon={Building2} title="Department Risk Heatmap" subtitle="Risk intensity by department — darker = higher risk" badge="Enterprise" />
        <div className="grid grid-cols-3 gap-3">
          {DEPARTMENTS_HEATMAP.map((dept) => {
            const heat = RISK_HEAT[dept.risk];
            return (
              <div key={dept.name} className={`${heat.bg} ${heat.border} border rounded-2xl p-4 transition-all hover:scale-[1.02] cursor-default`}>
                <div className="flex items-start justify-between mb-2">
                  <h3 className={`text-sm font-bold ${heat.text}`}>{dept.name}</h3>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${heat.bg} ${heat.text} border ${heat.border}`}>{heat.label}</span>
                </div>
                <div className={`text-xs ${heat.text} space-y-0.5 opacity-80`}>
                  <div>{dept.assets} assets</div>
                  <div>{dept.issues} open issues</div>
                </div>
                <div className="mt-2 h-1.5 bg-white/50 dark:bg-black/20 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${dept.risk >= 4 ? 'bg-red-500' : dept.risk >= 3 ? 'bg-amber-500' : dept.risk >= 2 ? 'bg-blue-500' : 'bg-emerald-500'}`}
                    style={{ width: `${(dept.risk / 4) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-3 flex-wrap">
          {Object.entries(RISK_HEAT).map(([k, v]) => (
            <div key={k} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-sm ${v.bg} border ${v.border}`} />
              <span className="text-xs text-slate-500">{v.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Section 7: Warranty Countdown ─────────────────────────── */}
      <section className="mb-10">
        <SectionHeader icon={Shield} title="Warranty Countdown" subtitle="Assets with warranty expiring within 12 months" badge="Premium" />
        <div className="glass-card rounded-2xl overflow-hidden">
          {!now ? (
            <div className="p-8 text-center text-slate-400">Loading warranty data...</div>
          ) : warrantyAssets.length === 0 ? (
            <div className="p-8 text-center text-slate-400">No warranties expiring within 12 months</div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {warrantyAssets.map((asset) => {
                const expired = asset.daysLeft < 0;
                const urgent = !expired && asset.daysLeft <= 90;
                return (
                  <div key={asset.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${expired ? 'bg-red-500' : urgent ? 'bg-amber-500 animate-pulse' : 'bg-blue-500'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{asset.name}</p>
                      <p className="text-xs text-slate-500">{asset.id} · {asset.vendor}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`text-sm font-bold ${expired ? 'text-red-600' : urgent ? 'text-amber-600' : 'text-blue-600'}`}>
                        {expired ? `${Math.abs(asset.daysLeft)}d ago` : `${asset.daysLeft}d left`}
                      </div>
                      <div className="text-xs text-slate-400">{formatDate(asset.warrantyExpiry)}</div>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 ${expired ? 'bg-red-50 text-red-700 border-red-200' : urgent ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                      {expired ? 'Expired' : urgent ? 'Urgent' : 'Active'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ─── Section 8: Emergency Maintenance Queue ─────────────────── */}
      <section className="mb-10">
        <SectionHeader icon={AlertTriangle} title="Emergency Maintenance Queue" subtitle="Critical issues requiring immediate attention" badge="Enterprise" />
        <div className="space-y-3">
          {emergencyWithElapsed.length === 0 ? (
            <div className="glass-card rounded-2xl p-8 text-center text-slate-400">No emergency issues at this time</div>
          ) : (
            emergencyWithElapsed.map((issue) => {
              const isEscalated = escalated.includes(issue.id);
              return (
                <div key={issue.id} className="glass-card rounded-2xl p-4 border-l-4 border-l-red-500">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">{issue.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{issue.assetName} · {issue.department}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="flex items-center gap-1 text-xs text-red-600 font-medium bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-full border border-red-100 dark:border-red-800">
                            <Timer className="w-3 h-3" /> {issue.elapsedH}h elapsed
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => setEscalated((prev) => prev.includes(issue.id) ? prev : [...prev, issue.id])}
                          disabled={isEscalated}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            isEscalated
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                              : 'gradient-brand text-white shadow-brand hover:opacity-90'
                          }`}
                        >
                          {isEscalated
                            ? <><CheckCircle className="w-3.5 h-3.5" /> Escalated</>
                            : <><Bell className="w-3.5 h-3.5" /> Escalate</>
                          }
                        </button>
                        <span className={`text-xs px-2 py-1 rounded-full border font-medium ${issue.slaStatus === 'breached' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                          SLA: {issue.slaStatus === 'breached' ? 'Breached' : 'At Risk'}
                        </span>
                        <span className="text-xs text-slate-500">{issue.reporter}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* ─── Section 9: Offline Sync UI ─────────────────────────────── */}
      <section className="mb-10">
        <SectionHeader icon={Wifi} title="Offline Sync" subtitle="Mobile sync status and pending changes" badge="Enterprise" />
        <div className="glass-card rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
              syncStatus === 'synced' ? 'bg-emerald-50 dark:bg-emerald-900/20' :
              syncStatus === 'syncing' ? 'bg-blue-50 dark:bg-blue-900/20' :
              'bg-red-50 dark:bg-red-900/20'
            }`}>
              {syncStatus === 'offline' ? (
                <WifiOff className="w-7 h-7 text-red-500" />
              ) : syncStatus === 'syncing' ? (
                <RefreshCw className="w-7 h-7 text-blue-500 animate-spin" />
              ) : (
                <Wifi className="w-7 h-7 text-emerald-500" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-base font-bold ${
                  syncStatus === 'synced' ? 'text-emerald-700 dark:text-emerald-400' :
                  syncStatus === 'syncing' ? 'text-blue-700 dark:text-blue-400' :
                  'text-red-700 dark:text-red-400'
                }`}>
                  {syncStatus === 'synced' ? 'All data synced' : syncStatus === 'syncing' ? 'Syncing...' : 'Offline — changes pending'}
                </span>
                <span className={`w-2 h-2 rounded-full ${
                  syncStatus === 'synced' ? 'bg-emerald-500' :
                  syncStatus === 'syncing' ? 'bg-blue-500 animate-pulse' :
                  'bg-red-500 animate-pulse'
                }`} />
              </div>
              <p className="text-xs text-slate-500">
                Last synced: {lastSync ? lastSync.toLocaleTimeString() : '—'} · {pendingChanges} pending change{pendingChanges !== 1 ? 's' : ''}
              </p>
              <div className="flex flex-wrap gap-4 mt-3">
                {[
                  { label: 'Assets cached', value: '1,284' },
                  { label: 'Issues cached', value: '89' },
                  { label: 'Pending uploads', value: pendingChanges },
                  { label: 'Cache size', value: '24.6 MB' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-lg font-bold text-slate-800 dark:text-slate-200">{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={handleSync}
              disabled={isSyncing || syncStatus === 'synced'}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex-shrink-0 ${
                isSyncing || syncStatus === 'synced'
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default'
                  : 'gradient-brand text-white shadow-brand hover:opacity-90'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Syncing...' : syncStatus === 'synced' ? 'Up to date' : 'Sync Now'}
            </button>
          </div>
        </div>
      </section>

      {/* ─── Section 10: Smart AI Recommendations ──────────────────── */}
      <section className="mb-6">
        <SectionHeader icon={Lightbulb} title="Smart AI Recommendations" subtitle="Intelligent suggestions to optimize operations" badge="AI-Powered" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AI_RECOMMENDATIONS.filter((r) => !dismissedRecs.includes(r.id)).map((rec) => {
            const RecIcon = rec.icon;
            const c = COLOR_MAP[rec.color];
            return (
              <div key={rec.id} className={`glass-card rounded-2xl p-5 border ${c.border} card-hover`}>
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
                    <RecIcon className={`w-4 h-4 ${c.text}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{rec.title}</p>
                      <button
                        onClick={() => setDismissedRecs((prev) => [...prev, rec.id])}
                        className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex-shrink-0"
                      >
                        <XCircle className="w-4 h-4 text-slate-300 hover:text-slate-500" />
                      </button>
                    </div>
                    <span className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 ${c.badge}`}>
                      {rec.impact}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3">{rec.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className={`w-3.5 h-3.5 ${c.text}`} />
                    <span className={`text-xs font-bold ${c.text}`}>{rec.saving}</span>
                  </div>
                  <button className={`flex items-center gap-1.5 text-xs font-semibold ${c.text} hover:opacity-70 transition-opacity`}>
                    Take Action <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        {dismissedRecs.length > 0 && (
          <button onClick={() => setDismissedRecs([])} className="mt-3 text-xs text-slate-400 hover:text-slate-600 transition-colors">
            Show {dismissedRecs.length} dismissed recommendation{dismissedRecs.length > 1 ? 's' : ''}
          </button>
        )}
      </section>
    </DashboardLayout>
  );
}
