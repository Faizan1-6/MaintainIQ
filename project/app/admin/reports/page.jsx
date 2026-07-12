'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { Button } from '@/components/ui/button';
import {
  FileBarChart, Download, Calendar, Clock, RefreshCw,
  Package, AlertCircle, Wrench, DollarSign, User, Shield,
  CheckCircle2, ChevronDown, ToggleLeft, ToggleRight, FileText,
  FileSpreadsheet, FileJson, History, Plus,
} from 'lucide-react';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';

const REPORT_TYPES = [
  {
    id: 'asset-inventory',
    name: 'Asset Inventory',
    description: 'Complete list of all assets with status, location, health scores, and valuation.',
    icon: Package,
    color: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600',
    lastGenerated: '2025-01-08T10:00:00Z',
  },
  {
    id: 'issue-summary',
    name: 'Issue Summary',
    description: 'Summary of all issues by priority, status, category and resolution times.',
    icon: AlertCircle,
    color: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-600',
    lastGenerated: '2025-01-07T16:00:00Z',
  },
  {
    id: 'maintenance-report',
    name: 'Maintenance Report',
    description: 'Scheduled vs completed maintenance, overdue tasks, and parts used.',
    icon: Wrench,
    color: 'bg-amber-100 dark:bg-amber-900/30',
    iconColor: 'text-amber-600',
    lastGenerated: '2025-01-06T09:00:00Z',
  },
  {
    id: 'cost-analysis',
    name: 'Cost Analysis',
    description: 'Maintenance costs, asset depreciation, and budget utilization breakdown.',
    icon: DollarSign,
    color: 'bg-emerald-100 dark:bg-emerald-900/30',
    iconColor: 'text-emerald-600',
    lastGenerated: '2025-01-05T14:00:00Z',
  },
  {
    id: 'tech-performance',
    name: 'Technician Performance',
    description: 'Individual technician metrics: jobs completed, avg resolution time, ratings.',
    icon: User,
    color: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600',
    lastGenerated: '2025-01-04T11:00:00Z',
  },
  {
    id: 'sla-compliance',
    name: 'SLA Compliance',
    description: 'SLA adherence rates by priority, department, and technician.',
    icon: Shield,
    color: 'bg-indigo-100 dark:bg-indigo-900/30',
    iconColor: 'text-indigo-600',
    lastGenerated: '2025-01-03T08:00:00Z',
  },
];

const GENERATED_HISTORY = [
  { id: 1, name: 'Asset Inventory', format: 'pdf', generatedAt: '2025-01-08T10:00:00Z', size: '2.4 MB', generatedBy: 'Admin User' },
  { id: 2, name: 'Issue Summary', format: 'csv', generatedAt: '2025-01-07T16:00:00Z', size: '0.8 MB', generatedBy: 'Sarah Mitchell' },
  { id: 3, name: 'Cost Analysis', format: 'excel', generatedAt: '2025-01-05T14:00:00Z', size: '1.2 MB', generatedBy: 'Admin User' },
  { id: 4, name: 'Technician Performance', format: 'pdf', generatedAt: '2025-01-04T11:00:00Z', size: '1.9 MB', generatedBy: 'Admin User' },
];

const FREQ_OPTIONS = ['Daily', 'Weekly', 'Monthly', 'Quarterly'];

export default function ReportsPage() {
  const [reportFormats, setReportFormats] = useState(
    Object.fromEntries(REPORT_TYPES.map(r => [r.id, 'pdf']))
  );
  const [generatingId, setGeneratingId] = useState(null);
  const [generatedIds, setGeneratedIds] = useState([]);
  const [history, setHistory] = useState(GENERATED_HISTORY);
  const [scheduledReports, setScheduledReports] = useState(
    Object.fromEntries(REPORT_TYPES.map(r => [r.id, { enabled: false, freq: 'Weekly' }]))
  );

  function handleGenerate(report) {
    setGeneratingId(report.id);
    setTimeout(() => {
      setGeneratingId(null);
      setGeneratedIds(prev => [...prev, report.id]);
      setHistory(prev => [{
        id: prev.length + 1,
        name: report.name,
        format: reportFormats[report.id],
        generatedAt: new Date().toISOString(),
        size: `${(Math.random() * 3 + 0.5).toFixed(1)} MB`,
        generatedBy: 'Admin User',
      }, ...prev]);
    }, 1500);
  }

  function toggleSchedule(id) {
    setScheduledReports(prev => ({
      ...prev,
      [id]: { ...prev[id], enabled: !prev[id].enabled },
    }));
  }

  function setScheduleFreq(id, freq) {
    setScheduledReports(prev => ({
      ...prev,
      [id]: { ...prev[id], freq },
    }));
  }

  const formatIcon = { pdf: FileText, csv: FileText, excel: FileSpreadsheet, json: FileJson };
  const formatColor = { pdf: 'text-red-600', csv: 'text-emerald-600', excel: 'text-green-600', json: 'text-blue-600' };

  return (
    <DashboardLayout title="Reports" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            Generate and schedule reports for your asset management data
          </p>
        </div>
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
        {REPORT_TYPES.map(report => {
          const Icon = report.icon;
          const isGenerating = generatingId === report.id;
          const isGenerated = generatedIds.includes(report.id);
          const fmt = reportFormats[report.id];
          const scheduled = scheduledReports[report.id];

          return (
            <div key={report.id} className="glass-card p-5 rounded-xl flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-xl ${report.color} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${report.iconColor}`} />
                </div>
                <button
                  onClick={() => toggleSchedule(report.id)}
                  className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
                    scheduled.enabled ? 'text-blue-600' : 'text-slate-400'
                  }`}
                >
                  {scheduled.enabled ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                  {scheduled.enabled ? 'Scheduled' : 'Schedule'}
                </button>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 dark:text-white">{report.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{report.description}</p>
              </div>

              {scheduled.enabled && (
                <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Calendar className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                  <Select
                    value={scheduled.freq}
                    onValueChange={v => setScheduleFreq(report.id, v)}
                  >
                    <SelectTrigger className="h-6 text-xs border-none bg-transparent p-0 shadow-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FREQ_OPTIONS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Last generated: {report.lastGenerated
                  ? new Date(report.lastGenerated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                  : 'Never'}
              </div>

              <div className="mt-auto space-y-2">
                {/* Format picker */}
                <div className="flex gap-1">
                  {['pdf', 'csv', 'excel'].map(f => (
                    <button
                      key={f}
                      onClick={() => setReportFormats(prev => ({ ...prev, [report.id]: f }))}
                      className={`flex-1 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                        fmt === f
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      {f.toUpperCase()}
                    </button>
                  ))}
                </div>

                {isGenerated && !isGenerating ? (
                  <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 text-xs">
                    <Download className="w-3.5 h-3.5" /> Download {fmt.toUpperCase()}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="w-full gradient-brand text-white gap-1.5 text-xs"
                    onClick={() => handleGenerate(report)}
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <><RefreshCw className="w-3.5 h-3.5 animate-spin" /> Generating...</>
                    ) : (
                      <><FileBarChart className="w-3.5 h-3.5" /> Generate Report</>
                    )}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Generated Reports History */}
      <div className="glass-card rounded-xl overflow-hidden mb-6">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <History className="w-4 h-4 text-slate-500" />
          <h3 className="font-semibold text-slate-800 dark:text-white text-sm">Generated Reports History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Report Name</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Format</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Generated At</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Size</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">By</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {history.map(entry => {
                const FmtIcon = formatIcon[entry.format] || FileText;
                return (
                  <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-3 font-medium text-slate-800 dark:text-white">{entry.name}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5">
                        <FmtIcon className={`w-3.5 h-3.5 ${formatColor[entry.format] || 'text-slate-400'}`} />
                        <span className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">{entry.format}</span>
                      </div>
                    </td>
                    <td className="p-3 text-slate-500 dark:text-slate-400 text-xs">
                      {new Date(entry.generatedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="p-3 text-slate-500 dark:text-slate-400 text-sm">{entry.size}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300 text-sm">{entry.generatedBy}</td>
                    <td className="p-3">
                      <Button size="sm" variant="outline" className="gap-1.5 h-7 text-xs">
                        <Download className="w-3 h-3" /> Download
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scheduled Reports Section */}
      <div className="glass-card p-5 rounded-xl">
        <h3 className="font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-500" /> Scheduled Reports
        </h3>
        {Object.values(scheduledReports).every(s => !s.enabled) ? (
          <div className="text-center py-8 text-slate-400">
            <Calendar className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No reports scheduled yet</p>
            <p className="text-xs mt-1">Toggle "Schedule" on any report card above to enable automatic generation</p>
          </div>
        ) : (
          <div className="space-y-2">
            {REPORT_TYPES.filter(r => scheduledReports[r.id]?.enabled).map(report => {
              const Icon = report.icon;
              const freq = scheduledReports[report.id].freq;
              return (
                <div key={report.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className={`w-7 h-7 rounded-lg ${report.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-3.5 h-3.5 ${report.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{report.name}</p>
                    <p className="text-xs text-slate-400">{freq} · {reportFormats[report.id].toUpperCase()}</p>
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                    {freq}
                  </span>
                  <button
                    onClick={() => toggleSchedule(report.id)}
                    className="text-xs text-slate-400 hover:text-red-500 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
