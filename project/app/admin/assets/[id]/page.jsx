'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MOCK_ASSETS, MOCK_ISSUES, MOCK_MAINTENANCE_SCHEDULE, STATUS_CONFIG, PRIORITY_CONFIG } from '@/lib/mock-data';
import { formatDate, formatDateTime, formatCurrency, getHealthLabel, HEALTH_SCORE_COLORS, timeAgo } from '@/lib/constants';
import {
  ArrowLeft, Edit2, QrCode, Printer, Trash2, MapPin, Tag, Calendar, DollarSign,
  User, Building2, Package, Shield, Clock, CheckCircle2, AlertCircle, Wrench,
  ChevronRight, ExternalLink, Star, Activity, TrendingUp, FileText,
} from 'lucide-react';

const StatusBadge = ({ status }) => {
  const map = { active: 'status-active', inactive: 'status-inactive', maintenance: 'status-maintenance', critical: 'status-critical' };
  const labels = { active: 'Active', inactive: 'Inactive', maintenance: 'Maintenance', critical: 'Critical' };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${map[status] || 'status-inactive'}`}>
      {labels[status] || status}
    </span>
  );
};

const PriorityBadge = ({ priority }) => {
  const cfg = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.low;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold priority-${priority}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
};

const IssueBadge = ({ status }) => {
  const map = { open: 'status-pending', in_progress: 'status-maintenance', resolved: 'status-resolved' };
  const labels = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved' };
  return <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${map[status] || 'status-pending'}`}>{labels[status] || status}</span>;
};

const CircularProgress = ({ score, size = 96 }) => {
  const label = getHealthLabel(score);
  const color = HEALTH_SCORE_COLORS[label];
  const radius = 36;
  const circ = 2 * Math.PI * radius;
  const dash = (score / 100) * circ;
  const colorMap = { excellent: '#10B981', good: '#3B82F6', fair: '#F59E0B', poor: '#EF4444' };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 96 96" className="-rotate-90">
          <circle cx="48" cy="48" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="8" />
          <circle
            cx="48" cy="48" r={radius} fill="none"
            stroke={colorMap[label]} strokeWidth="8"
            strokeDasharray={`${dash} ${circ - dash}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${color.text}`}>{score}</span>
          <span className="text-xs text-slate-400">/ 100</span>
        </div>
      </div>
      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${color.light}`}>{label.charAt(0).toUpperCase() + label.slice(1)}</span>
    </div>
  );
};

const QRPattern = () => (
  <div className="w-32 h-32 bg-white border-4 border-slate-800 rounded-lg p-2 mx-auto">
    <div className="w-full h-full grid grid-cols-7 gap-0.5">
      {Array.from({ length: 49 }).map((_, i) => {
        const pattern = [0,1,2,3,4,5,6,7,14,21,28,35,42,43,44,45,46,47,48,8,9,10,11,12,13,22,23,24,25,26,27,36,37,38,39,40,41];
        const filled = [0,1,2,3,4,5,6,7,13,14,20,21,22,23,24,25,26,27,28,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,15,16,17,18,19];
        return (
          <div key={i} className={`rounded-sm ${filled.includes(i) ? 'bg-slate-800' : 'bg-white'}`} />
        );
      })}
    </div>
  </div>
);

export default function AssetDetailPage({ params }) {
  const assetId = params?.id || 'AST-001';
  const asset = MOCK_ASSETS.find((a) => a.id === assetId) || MOCK_ASSETS[0];
  const assetIssues = MOCK_ISSUES.filter((i) => i.assetId === asset.id);
  const schedule = MOCK_MAINTENANCE_SCHEDULE.filter((m) => m.assetId === asset.id);
  const [activeTab, setActiveTab] = useState('issues');

  const [warrantyDaysLeft, setWarrantyDaysLeft] = useState(null);
  const warrantyValid = warrantyDaysLeft !== null ? warrantyDaysLeft > 0 : true;

  useEffect(() => {
    setWarrantyDaysLeft(Math.ceil((new Date(asset.warrantyExpiry) - new Date()) / (1000 * 60 * 60 * 24)));
  }, [asset.warrantyExpiry]);
  const label = getHealthLabel(asset.healthScore);
  const color = HEALTH_SCORE_COLORS[label];

  const TIMELINE = [
    { icon: Package, color: 'bg-blue-100 text-blue-600', text: 'Asset created in system', date: asset.purchaseDate },
    { icon: Wrench, color: 'bg-amber-100 text-amber-600', text: 'Last preventive maintenance completed', date: asset.lastMaintenance },
    { icon: AlertCircle, color: 'bg-red-100 text-red-600', text: 'Critical issue reported', date: assetIssues[0]?.createdAt || asset.lastMaintenance },
    { icon: CheckCircle2, color: 'bg-emerald-100 text-emerald-600', text: 'Status updated', date: asset.lastMaintenance },
  ];

  return (
    <DashboardLayout title={asset.name} role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Link href="/admin/assets" className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <ArrowLeft className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          </Link>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">{asset.name}</h1>
              <StatusBadge status={asset.status} />
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-mono text-blue-600 font-semibold">{asset.id}</span>
              <span className="text-slate-300">·</span>
              <span className="text-xs text-slate-500">{asset.category}</span>
              <span className="text-slate-300">·</span>
              <span className="text-xs text-slate-500">{asset.location}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
            <Edit2 className="w-3.5 h-3.5" /> Edit
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
            <QrCode className="w-3.5 h-3.5" /> Generate QR
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
            <Printer className="w-3.5 h-3.5" /> Print Label
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm border border-red-200 rounded-lg hover:bg-red-50 text-red-600 transition-colors">
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Left Column */}
        <div className="space-y-4">
          {/* Asset Info Card */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="h-40 overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
              {asset.image ? (
                <img src={asset.image} alt={asset.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Package className="w-16 h-16 text-slate-300" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="p-4 space-y-3">
              {[
                { icon: Tag, label: 'Serial No.', value: asset.serialNo },
                { icon: Package, label: 'Model', value: asset.model },
                { icon: User, label: 'Vendor', value: asset.vendor },
                { icon: MapPin, label: 'Location', value: asset.location },
                { icon: Building2, label: 'Department', value: asset.department },
                { icon: Calendar, label: 'Purchase Date', value: formatDate(asset.purchaseDate) },
                { icon: DollarSign, label: 'Purchase Price', value: formatCurrency(asset.purchasePrice) },
                { icon: TrendingUp, label: 'Current Value', value: formatCurrency(asset.currentValue) },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                    <row.icon className="w-3.5 h-3.5 text-slate-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">{row.label}</div>
                    <div className="text-sm font-medium text-slate-700 dark:text-slate-300">{row.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Health Score */}
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900 dark:text-white">Health Score</h3>
              <Activity className="w-4 h-4 text-slate-400" />
            </div>
            <div className="flex items-center justify-center mb-4">
              <CircularProgress score={asset.healthScore} size={120} />
            </div>
            <div className="space-y-2">
              {[
                { label: 'Mechanical', score: 88 },
                { label: 'Electrical', score: asset.healthScore },
                { label: 'Structural', score: 95 },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 w-20">{item.label}</span>
                  <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${color.bg}`} style={{ width: `${item.score}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 w-8 text-right">{item.score}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Warranty Card */}
          <div className={`glass-card rounded-2xl p-5 ${warrantyValid ? '' : 'border-red-200 dark:border-red-800'}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-900 dark:text-white">Warranty</h3>
              <Shield className={`w-4 h-4 ${warrantyValid ? 'text-emerald-500' : 'text-red-500'}`} />
            </div>
            <div className={`text-3xl font-bold mb-1 ${warrantyValid ? 'text-slate-900 dark:text-white' : 'text-red-600'}`}>
              {warrantyValid ? `${warrantyDaysLeft}d` : 'Expired'}
            </div>
            <div className="text-xs text-slate-500 mb-3">
              {warrantyValid ? 'remaining' : `Expired ${Math.abs(warrantyDaysLeft)} days ago`}
            </div>
            <div className="text-xs text-slate-400">Expiry: {formatDate(asset.warrantyExpiry)}</div>
            <div className="text-xs text-slate-400">Vendor: {asset.vendor}</div>
          </div>

          {/* QR Code */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">QR Code</h3>
            <QRPattern />
            <p className="text-center text-xs text-slate-400 mt-3">{asset.id}</p>
            <button className="w-full mt-3 py-2 text-xs font-semibold text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-1.5">
              <QrCode className="w-3.5 h-3.5" /> Download QR
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="xl:col-span-2 space-y-4">
          {/* Tabs */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex border-b border-slate-100 dark:border-slate-800">
              {[
                { id: 'issues', label: 'Issue History', count: assetIssues.length },
                { id: 'maintenance', label: 'Maintenance', count: schedule.length },
                { id: 'timeline', label: 'Timeline', count: null },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  {tab.label}
                  {tab.count !== null && (
                    <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-semibold ${activeTab === tab.id ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="p-5">
              {activeTab === 'issues' && (
                <div className="space-y-3">
                  {assetIssues.length === 0 ? (
                    <div className="text-center py-8">
                      <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                      <p className="text-slate-500 text-sm">No issues reported for this asset</p>
                    </div>
                  ) : assetIssues.map((issue) => (
                    <div key={issue.id} className="flex items-start gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 transition-colors">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${issue.priority === 'critical' ? 'bg-red-50' : issue.priority === 'high' ? 'bg-orange-50' : 'bg-amber-50'}`}>
                        <AlertCircle className={`w-4 h-4 ${issue.priority === 'critical' ? 'text-red-500' : issue.priority === 'high' ? 'text-orange-500' : 'text-amber-500'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 flex-wrap">
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{issue.title}</span>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <PriorityBadge priority={issue.priority} />
                            <IssueBadge status={issue.status} />
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                          <span>{issue.id}</span>
                          <span>·</span>
                          <span>by {issue.reporter}</span>
                          <span>·</span>
                          <span>{timeAgo(issue.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'maintenance' && (
                <div className="space-y-3">
                  {schedule.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-10 h-10 text-blue-300 mx-auto mb-2" />
                      <p className="text-slate-500 text-sm">No maintenance scheduled</p>
                    </div>
                  ) : schedule.map((ms) => (
                    <div key={ms.id} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{ms.type} Maintenance</span>
                          <div className="text-xs text-slate-400 mt-0.5">{ms.id}</div>
                        </div>
                        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Scheduled</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><span className="text-slate-400">Date: </span><span className="text-slate-600">{formatDate(ms.scheduledDate)}</span></div>
                        <div><span className="text-slate-400">Assigned: </span><span className="text-slate-600">{ms.assignedTo}</span></div>
                        <div><span className="text-slate-400">Hours: </span><span className="text-slate-600">{ms.estimatedHours}h</span></div>
                        <div><span className="text-slate-400">Cost: </span><span className="text-slate-600 font-semibold">{formatCurrency(ms.estimatedCost)}</span></div>
                      </div>
                      {ms.parts.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {ms.parts.map((p) => (
                            <span key={p} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded">{p}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {/* Past maintenance */}
                  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 opacity-60">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm font-medium text-slate-600">Preventive Maintenance</span>
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">Completed</span>
                    </div>
                    <div className="text-xs text-slate-400">Completed on {formatDate(asset.lastMaintenance)}</div>
                  </div>
                </div>
              )}

              {activeTab === 'timeline' && (
                <div className="relative">
                  <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-slate-800" />
                  <div className="space-y-4">
                    {TIMELINE.map((item, i) => (
                      <div key={i} className="flex items-start gap-4 relative">
                        <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0 z-10 shadow-sm`}>
                          <item.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 pt-1.5">
                          <p className="text-sm text-slate-700 dark:text-slate-300">{item.text}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{formatDate(item.date)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cost Summary */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Cost Summary</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Purchase Price', value: formatCurrency(asset.purchasePrice), color: 'text-slate-700', bg: 'bg-slate-50' },
                { label: 'Current Value', value: formatCurrency(asset.currentValue), color: 'text-blue-700', bg: 'bg-blue-50' },
                { label: 'Depreciation', value: formatCurrency(asset.purchasePrice - asset.currentValue), color: 'text-amber-700', bg: 'bg-amber-50' },
                { label: 'Maint. Cost YTD', value: formatCurrency(Math.round(asset.purchasePrice * 0.05)), color: 'text-emerald-700', bg: 'bg-emerald-50' },
              ].map((item) => (
                <div key={item.label} className={`${item.bg} dark:bg-slate-800/50 rounded-xl p-3`}>
                  <div className="text-xs text-slate-400 mb-1">{item.label}</div>
                  <div className={`text-base font-bold ${item.color}`}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
