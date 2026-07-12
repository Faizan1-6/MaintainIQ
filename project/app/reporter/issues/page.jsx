'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ISSUES, STATUS_CONFIG, PRIORITY_CONFIG } from '@/lib/mock-data';
import { formatDate, timeAgo } from '@/lib/constants';
import {
  Plus, Search, Filter, Eye, AlertCircle, Clock, CheckCircle2,
  Inbox, ChevronRight, ChevronDown, MoreHorizontal
} from 'lucide-react';

const myIssues = [
  { id: 'ISS-0041', title: 'HVAC not cooling in office 3B', asset: 'HVAC Unit B-12', priority: 'critical', status: 'in_progress', created: '2024-03-14', updated: '2024-03-14' },
  { id: 'ISS-0038', title: 'Elevator door slow closing', asset: 'Elevator #3', priority: 'medium', status: 'pending', created: '2024-03-12', updated: '2024-03-13' },
  { id: 'ISS-0035', title: 'Flickering lights in conference room', asset: 'Lighting System A', priority: 'low', status: 'resolved', created: '2024-03-08', updated: '2024-03-11' },
  { id: 'ISS-0031', title: 'Water dispenser not cooling', asset: 'Water Dispenser WD-2', priority: 'low', status: 'resolved', created: '2024-03-05', updated: '2024-03-09' },
  { id: 'ISS-0028', title: 'Printer paper jam error persistent', asset: 'Printer P-08', priority: 'medium', status: 'in_progress', created: '2024-03-02', updated: '2024-03-12' },
  { id: 'ISS-0022', title: 'Broken window handle in meeting room 2', asset: 'Meeting Room MR-2', priority: 'low', status: 'resolved', created: '2024-02-28', updated: '2024-03-02' },
  { id: 'ISS-0018', title: 'Air conditioning noise level too high', asset: 'AC Unit AC-5', priority: 'medium', status: 'resolved', created: '2024-02-22', updated: '2024-02-25' },
];

const priorityClasses = {
  critical: 'priority-critical',
  high: 'priority-high',
  medium: 'priority-medium',
  low: 'priority-low',
};

const statusConfig = {
  in_progress: { label: 'In Progress', cls: 'status-active', icon: Clock },
  pending: { label: 'Open', cls: 'status-pending', icon: AlertCircle },
  resolved: { label: 'Resolved', cls: 'status-resolved', icon: CheckCircle2 },
};

export default function ReporterIssuesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created');

  const filtered = myIssues.filter(issue => {
    const matchSearch = issue.title.toLowerCase().includes(search.toLowerCase()) ||
      issue.asset.toLowerCase().includes(search.toLowerCase()) ||
      issue.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || issue.status === statusFilter;
    const matchPriority = priorityFilter === 'all' || issue.priority === priorityFilter;
    return matchSearch && matchStatus && matchPriority;
  });

  return (
    <DashboardLayout title="My Issues" role="reporter">
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">My Reported Issues</h1>
            <p className="text-sm text-slate-500">Track and manage your submitted issue reports</p>
          </div>
          <a
            href="/reporter/issues/new"
            className="flex items-center gap-2 gradient-brand text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-blue-200"
          >
            <Plus className="w-4 h-4" /> Report New Issue
          </a>
        </div>

        {/* Filters */}
        <div className="glass-card p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search issues..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">All Status</option>
              <option value="pending">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">All Priority</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="created">Sort: Newest</option>
            <option value="updated">Sort: Last Updated</option>
            <option value="priority">Sort: Priority</option>
          </select>
        </div>

        {/* Results count */}
        <p className="text-sm text-slate-500">{filtered.length} issues found</p>

        {/* Issues Table */}
        {filtered.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <Inbox className="w-14 h-14 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-500 font-medium text-lg">No issues found</p>
            <p className="text-slate-400 text-sm mt-1 mb-5">Try adjusting your search or filters</p>
            <a
              href="/reporter/issues/new"
              className="inline-flex items-center gap-2 gradient-brand text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Plus className="w-4 h-4" /> Report Your First Issue
            </a>
          </div>
        ) : (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Issue</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Asset</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Priority</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Created</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Updated</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map(issue => {
                    const st = statusConfig[issue.status] ?? { label: issue.status, cls: 'status-pending', icon: Clock };
                    const StatusIcon = st.icon;
                    return (
                      <tr key={issue.id} className="hover:bg-blue-50/20 transition-colors group">
                        <td className="px-4 py-3.5">
                          <p className="text-xs font-mono text-slate-400">{issue.id}</p>
                          <p className="text-sm font-medium text-slate-800 mt-0.5">{issue.title}</p>
                        </td>
                        <td className="px-4 py-3.5 hidden md:table-cell">
                          <p className="text-sm text-slate-600">{issue.asset}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityClasses[issue.priority]}`}>
                            {issue.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 w-fit ${st.cls}`}>
                            <StatusIcon className="w-3 h-3" />{st.label}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 hidden lg:table-cell">
                          <p className="text-sm text-slate-500">{issue.created}</p>
                        </td>
                        <td className="px-4 py-3.5 hidden lg:table-cell">
                          <p className="text-sm text-slate-500">{issue.updated}</p>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <a
                            href={`/reporter/issues/${issue.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" /> View
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
