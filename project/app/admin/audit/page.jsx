'use client';

import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_AUDIT_LOGS } from '@/lib/mock-data';
import { formatDateTime, timeAgo } from '@/lib/constants';
import {
  Search, Filter, Download, List, Clock,
  User, Shield, Package, AlertCircle, CheckCircle,
  QrCode, UserCog, RefreshCw, Eye, ChevronDown,
  FileText, X, Calendar,
} from 'lucide-react';

const EXTENDED_AUDIT_LOGS = [
  ...MOCK_AUDIT_LOGS,
  { id: 'AUD-007', action: 'Issue Created', entity: 'Issue', entityId: 'ISS-001', user: 'John Carter', userRole: 'Reporter', ip: '192.168.1.50', timestamp: '2025-01-08T09:15:00Z', details: 'Critical issue reported for Air Compressor A1' },
  { id: 'AUD-008', action: 'Issue Created', entity: 'Issue', entityId: 'ISS-004', user: 'Emma Wilson', userRole: 'Facilities Staff', ip: '192.168.1.72', timestamp: '2025-01-08T11:30:00Z', details: 'Critical HVAC refrigerant leak reported' },
  { id: 'AUD-009', action: 'Maintenance Scheduled', entity: 'Asset', entityId: 'AST-005', user: 'Sarah Mitchell', userRole: 'Supervisor', ip: '192.168.1.18', timestamp: '2025-01-07T10:00:00Z', details: 'Conveyor Belt inspection scheduled for Feb 28' },
  { id: 'AUD-010', action: 'User Login', entity: 'User', entityId: 'USR-001', user: 'Admin User', userRole: 'Administrator', ip: '192.168.1.42', timestamp: '2025-01-08T08:00:00Z', details: 'Admin user logged in from 192.168.1.42' },
  { id: 'AUD-011', action: 'Report Generated', entity: 'Report', entityId: 'RPT-024', user: 'Admin User', userRole: 'Administrator', ip: '192.168.1.42', timestamp: '2025-01-07T16:45:00Z', details: 'Monthly maintenance cost report generated' },
  { id: 'AUD-012', action: 'Settings Changed', entity: 'Settings', entityId: 'CFG-001', user: 'Admin User', userRole: 'Administrator', ip: '192.168.1.42', timestamp: '2025-01-06T14:00:00Z', details: 'SLA thresholds updated for Critical priority: 4h → 2h' },
  { id: 'AUD-013', action: 'Asset Decommissioned', entity: 'Asset', entityId: 'AST-009', user: 'Admin User', userRole: 'Administrator', ip: '192.168.1.42', timestamp: '2025-01-05T11:00:00Z', details: 'Old pump unit decommissioned and removed from active inventory' },
  { id: 'AUD-014', action: 'Issue Assigned', entity: 'Issue', entityId: 'ISS-002', user: 'Sarah Mitchell', userRole: 'Supervisor', ip: '192.168.1.18', timestamp: '2025-01-07T15:00:00Z', details: 'CNC spindle issue assigned to Sarah Chen for investigation' },
];

const ACTION_ICON_MAP = {
  'Asset Created': { icon: Package, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  'Asset Status Changed': { icon: RefreshCw, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  'Asset Decommissioned': { icon: X, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
  'Issue Created': { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
  'Issue Assigned': { icon: User, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  'Issue Resolved': { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  'QR Code Generated': { icon: QrCode, color: 'text-slate-600', bg: 'bg-slate-50 dark:bg-slate-800/50' },
  'User Role Updated': { icon: UserCog, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
  'User Login': { icon: User, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  'Maintenance Scheduled': { icon: Calendar, color: 'text-cyan-600', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
  'Report Generated': { icon: FileText, color: 'text-slate-600', bg: 'bg-slate-50 dark:bg-slate-800/50' },
  'Settings Changed': { icon: Shield, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20' },
};

const ENTITY_TYPES = ['All', 'Asset', 'Issue', 'User', 'Report', 'Settings'];
const ACTION_TYPES = ['All', ...Object.keys(ACTION_ICON_MAP)];

function getActionConfig(action) {
  return ACTION_ICON_MAP[action] || { icon: FileText, color: 'text-slate-500', bg: 'bg-slate-50 dark:bg-slate-800' };
}

export default function AuditPage() {
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('All');
  const [entityFilter, setEntityFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [viewMode, setViewMode] = useState('table');
  const [expandedLog, setExpandedLog] = useState(null);

  const filtered = useMemo(() => {
    return EXTENDED_AUDIT_LOGS.filter((log) => {
      const matchSearch =
        !search ||
        log.action.toLowerCase().includes(search.toLowerCase()) ||
        log.user.toLowerCase().includes(search.toLowerCase()) ||
        log.entityId.toLowerCase().includes(search.toLowerCase()) ||
        log.details.toLowerCase().includes(search.toLowerCase());
      const matchAction = actionFilter === 'All' || log.action === actionFilter;
      const matchEntity = entityFilter === 'All' || log.entity === entityFilter;
      const logDate = new Date(log.timestamp);
      const matchFrom = !dateFrom || logDate >= new Date(dateFrom);
      const matchTo = !dateTo || logDate <= new Date(dateTo + 'T23:59:59');
      return matchSearch && matchAction && matchEntity && matchFrom && matchTo;
    }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [search, actionFilter, entityFilter, dateFrom, dateTo]);

  const handleExportCSV = () => {
    const headers = ['ID', 'Action', 'Entity', 'Entity ID', 'User', 'Role', 'IP', 'Timestamp', 'Details'];
    const rows = filtered.map((l) => [
      l.id, l.action, l.entity, l.entityId, l.user, l.userRole, l.ip,
      formatDateTime(l.timestamp), `"${l.details}"`,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'audit-logs.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setSearch('');
    setActionFilter('All');
    setEntityFilter('All');
    setDateFrom('');
    setDateTo('');
  };

  const hasFilters = search || actionFilter !== 'All' || entityFilter !== 'All' || dateFrom || dateTo;

  return (
    <DashboardLayout title="Audit Logs" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Audit Logs</h1>
          <p className="text-sm text-slate-500 mt-0.5">Complete audit trail of all system activities</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1">
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'table' ? 'gradient-brand text-white shadow-brand' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
            >
              <List className="w-3.5 h-3.5" /> Table
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'timeline' ? 'gradient-brand text-white shadow-brand' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
            >
              <Clock className="w-3.5 h-3.5" /> Timeline
            </button>
          </div>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium gradient-brand text-white rounded-lg shadow-brand hover:opacity-90 transition-opacity"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-2xl p-4 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actions, users, entities…"
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none"
            >
              {ACTION_TYPES.map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>
          <div className="relative">
            <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <select
              value={entityFilter}
              onChange={(e) => setEntityFilter(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none"
            >
              {ENTITY_TYPES.map((e) => <option key={e}>{e}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="flex-1 min-w-0 px-2 py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <span className="text-slate-400 text-xs flex-shrink-0">–</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="flex-1 min-w-0 px-2 py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-slate-500">
            Showing <span className="font-semibold text-slate-800 dark:text-slate-200">{filtered.length}</span> of {EXTENDED_AUDIT_LOGS.length} entries
          </span>
          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 font-medium transition-colors">
              <X className="w-3.5 h-3.5" /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[800px]">
              <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <tr>
                  {['Log ID', 'Action', 'Entity', 'User', 'IP Address', 'Timestamp', ''].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider py-3 px-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                {filtered.map((log) => {
                  const cfg = getActionConfig(log.action);
                  const LogIcon = cfg.icon;
                  const isExpanded = expandedLog === log.id;
                  return (
                    <>
                      <tr
                        key={log.id}
                        className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
                        onClick={() => setExpandedLog(isExpanded ? null : log.id)}
                      >
                        <td className="py-3 px-4">
                          <span className="text-xs font-mono text-slate-500">{log.id}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className={`w-7 h-7 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                              <LogIcon className={`w-3.5 h-3.5 ${cfg.color}`} />
                            </div>
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{log.action}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{log.entity}</span>
                            <span className="text-xs text-slate-400 ml-1 font-mono">#{log.entityId}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full gradient-brand flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0">
                              {log.user.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                            </div>
                            <div>
                              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{log.user}</p>
                              <p className="text-[10px] text-slate-400">{log.userRole}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-xs font-mono text-slate-500">{log.ip}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">{formatDateTime(log.timestamp)}</p>
                            <p className="text-[10px] text-slate-400">{timeAgo(log.timestamp)}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr key={`${log.id}-detail`} className="bg-slate-50/80 dark:bg-slate-800/30">
                          <td colSpan={7} className="px-4 py-3">
                            <div className="flex items-start gap-2">
                              <Eye className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                              <p className="text-xs text-slate-600 dark:text-slate-400">{log.details}</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="p-12 text-center text-slate-400">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No audit logs match your filters</p>
            </div>
          )}
        </div>
      )}

      {/* TIMELINE VIEW */}
      {viewMode === 'timeline' && (
        <div>
          {filtered.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center text-slate-400">
              <Clock className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No audit logs match your filters</p>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700" />
              <div className="space-y-1">
                {filtered.map((log, i) => {
                  const cfg = getActionConfig(log.action);
                  const LogIcon = cfg.icon;
                  return (
                    <div key={log.id} className="relative flex items-start gap-4 pl-16 pb-4">
                      <div className={`absolute left-4 w-8 h-8 rounded-full ${cfg.bg} border-2 border-white dark:border-slate-950 flex items-center justify-center shadow-sm flex-shrink-0`}>
                        <LogIcon className={`w-3.5 h-3.5 ${cfg.color}`} />
                      </div>
                      <div className="glass-card rounded-2xl p-4 flex-1 card-hover">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <span className={`text-xs font-bold ${cfg.color}`}>{log.action}</span>
                              <span className="text-xs text-slate-400 font-mono">#{log.entityId}</span>
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">{log.entity}</span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{log.details}</p>
                            <div className="flex items-center gap-3 mt-2 flex-wrap">
                              <div className="flex items-center gap-1.5">
                                <div className="w-4 h-4 rounded-full gradient-brand flex items-center justify-center text-white text-[8px] font-bold">
                                  {log.user.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                                </div>
                                <span className="text-xs text-slate-600 dark:text-slate-400">{log.user}</span>
                                <span className="text-xs text-slate-400">·</span>
                                <span className="text-xs text-slate-400">{log.userRole}</span>
                              </div>
                              <span className="text-xs font-mono text-slate-400">{log.ip}</span>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-xs text-slate-500">{timeAgo(log.timestamp)}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{formatDateTime(log.timestamp)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
