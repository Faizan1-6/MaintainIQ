'use client';

import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ISSUES, PRIORITY_CONFIG, STATUS_CONFIG } from '@/lib/mock-data';
import { formatDate, formatDateTime, timeAgo } from '@/lib/constants';
import {
  Search, Filter, AlertCircle, CheckCircle2, Clock, Zap, Plus,
  ChevronLeft, ChevronRight, CheckSquare, Square, SlidersHorizontal,
  MoreHorizontal, Eye, UserCheck, X, Download,
} from 'lucide-react';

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
  const map = { open: 'status-pending', in_progress: 'status-maintenance', resolved: 'status-resolved', closed: 'status-inactive' };
  const labels = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved', closed: 'Closed' };
  return <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${map[status] || 'status-pending'}`}>{labels[status] || status}</span>;
};

const SlaIndicator = ({ slaStatus }) => {
  const config = {
    on_track: { color: 'bg-emerald-500', label: 'On Track', text: 'text-emerald-700' },
    at_risk: { color: 'bg-amber-500', label: 'At Risk', text: 'text-amber-700' },
    breached: { color: 'bg-red-500', label: 'Breached', text: 'text-red-700' },
    resolved: { color: 'bg-slate-400', label: 'Resolved', text: 'text-slate-600' },
  };
  const c = config[slaStatus] || config.on_track;
  return (
    <div className="flex items-center gap-1.5">
      <span className={`w-2 h-2 rounded-full ${c.color} flex-shrink-0`} />
      <span className={`text-xs font-medium ${c.text}`}>{c.label}</span>
    </div>
  );
};

const PRIORITIES = ['All', 'critical', 'high', 'medium', 'low'];
const STATUSES = ['All', 'open', 'in_progress', 'resolved', 'closed'];

export default function IssuesPage() {
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filtered = useMemo(() => {
    return MOCK_ISSUES.filter((issue) => {
      const q = search.toLowerCase();
      const matchSearch = !q || issue.title.toLowerCase().includes(q) || issue.id.toLowerCase().includes(q) || issue.assetName.toLowerCase().includes(q);
      const matchPriority = priorityFilter === 'All' || issue.priority === priorityFilter;
      const matchStatus = statusFilter === 'All' || issue.status === statusFilter;
      return matchSearch && matchPriority && matchStatus;
    });
  }, [search, priorityFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleSelect = (id) => setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const toggleAll = () => setSelected(paginated.length === selected.length ? [] : paginated.map((i) => i.id));

  const stats = [
    { label: 'Open', value: MOCK_ISSUES.filter((i) => i.status === 'open').length, icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    { label: 'In Progress', value: MOCK_ISSUES.filter((i) => i.status === 'in_progress').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
    { label: 'Resolved', value: MOCK_ISSUES.filter((i) => i.status === 'resolved').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { label: 'Critical', value: MOCK_ISSUES.filter((i) => i.priority === 'critical').length, icon: Zap, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
  ];

  return (
    <DashboardLayout title="Issues" role="admin">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Issues</h1>
          <p className="text-sm text-slate-500 mt-0.5">Track and manage all reported issues</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg gradient-brand shadow-brand hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Report Issue
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {stats.map((s) => (
          <div key={s.label} className={`glass-card rounded-xl p-4 border ${s.border} card-hover`}>
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
            </div>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="glass-card rounded-xl p-4 mb-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
              placeholder="Search by title, ID, asset name..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          </div>
          <select
            value={priorityFilter}
            onChange={(e) => { setPriorityFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-300"
          >
            {PRIORITIES.map((p) => <option key={p} value={p}>{p === 'All' ? 'All Priorities' : p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-300"
          >
            {STATUSES.map((s) => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <input
              type="date"
              className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-300"
            />
            <span className="text-xs text-slate-400">to</span>
            <input
              type="date"
              className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-300"
            />
          </div>
          {(search || priorityFilter !== 'All' || statusFilter !== 'All') && (
            <button
              onClick={() => { setSearch(''); setPriorityFilter('All'); setStatusFilter('All'); setPage(1); }}
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {selected.length > 0 && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-100 dark:border-blue-800 px-4 py-2.5 flex items-center gap-3">
            <span className="text-sm text-blue-700 font-medium">{selected.length} selected</span>
            <button className="text-xs text-blue-600 hover:underline flex items-center gap-1"><UserCheck className="w-3.5 h-3.5" /> Assign</button>
            <button className="text-xs text-emerald-600 hover:underline flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Resolve</button>
            <button className="text-xs text-red-600 hover:underline flex items-center gap-1"><X className="w-3.5 h-3.5" /> Close</button>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="w-10 px-4 py-3">
                  <button onClick={toggleAll} className="text-slate-400 hover:text-slate-600">
                    {selected.length === paginated.length && paginated.length > 0
                      ? <CheckSquare className="w-4 h-4 text-blue-600" />
                      : <Square className="w-4 h-4" />
                    }
                  </button>
                </th>
                {['ID', 'Title / Asset', 'Reporter', 'Priority', 'Status', 'Assigned To', 'Created', 'Due', 'SLA', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider py-3 px-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <AlertCircle className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-500 font-medium">No issues found</p>
                      <p className="text-slate-400 text-xs">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              ) : paginated.map((issue) => (
                <tr key={issue.id} className={`hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors ${selected.includes(issue.id) ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleSelect(issue.id)} className="text-slate-400 hover:text-slate-600">
                      {selected.includes(issue.id) ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4" />}
                    </button>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="text-xs font-mono font-semibold text-blue-600">{issue.id}</span>
                  </td>
                  <td className="py-3 px-3 max-w-[180px]">
                    <div className="font-medium text-slate-800 dark:text-slate-200 text-sm truncate">{issue.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5 truncate">{issue.assetName}</div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300">{issue.reporter}</div>
                    <div className="text-xs text-slate-400">{issue.reporterRole}</div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap"><PriorityBadge priority={issue.priority} /></td>
                  <td className="py-3 px-3 whitespace-nowrap"><StatusBadge status={issue.status} /></td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="text-xs text-slate-600 dark:text-slate-400">{issue.assignedTo || <span className="text-slate-300 italic">Unassigned</span>}</span>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="text-xs text-slate-500">{timeAgo(issue.createdAt)}</span>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="text-xs font-medium text-slate-500">
                      {formatDate(issue.dueAt)}
                    </span>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap"><SlaIndicator slaStatus={issue.slaStatus} /></td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 transition-colors" title="View">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-600 transition-colors" title="Assign">
                        <UserCheck className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 transition-colors" title="More">
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Showing {filtered.length === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} issues
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${p === page ? 'gradient-brand text-white' : 'border border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-slate-50'}`}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
