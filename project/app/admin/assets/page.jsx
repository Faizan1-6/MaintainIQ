'use client';

import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ASSETS, MOCK_CATEGORIES, MOCK_LOCATIONS, STATUS_CONFIG } from '@/lib/mock-data';
import { formatDate, formatCurrency, getHealthLabel, HEALTH_SCORE_COLORS } from '@/lib/constants';
import Link from 'next/link';
import {
  Plus, Search, Filter, Eye, Edit2, QrCode, ChevronLeft, ChevronRight,
  Package, Activity, AlertTriangle, Wrench, Download, Upload, MoreHorizontal,
  CheckSquare, Square, SlidersHorizontal,
} from 'lucide-react';

const StatusBadge = ({ status }) => {
  const map = {
    active: 'status-active',
    inactive: 'status-inactive',
    maintenance: 'status-maintenance',
    critical: 'status-critical',
  };
  const labels = { active: 'Active', inactive: 'Inactive', maintenance: 'Maintenance', critical: 'Critical' };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${map[status] || 'status-inactive'}`}>
      {labels[status] || status}
    </span>
  );
};

const HealthBar = ({ score }) => {
  const label = getHealthLabel(score);
  const color = HEALTH_SCORE_COLORS[label];
  return (
    <div className="flex items-center gap-2 min-w-[80px]">
      <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full ${color.bg}`} style={{ width: `${score}%` }} />
      </div>
      <span className={`text-xs font-semibold w-8 text-right ${color.text}`}>{score}%</span>
    </div>
  );
};

const DEPARTMENTS = ['All', 'Manufacturing', 'Production', 'Logistics', 'Facilities', 'IT', 'Safety'];
const STATUSES = ['All', 'active', 'inactive', 'maintenance', 'critical'];
const CATEGORIES_FILTER = ['All', 'Mechanical', 'Machinery', 'Vehicle', 'Electrical', 'IT Equipment', 'Safety'];

export default function AssetsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filtered = useMemo(() => {
    return MOCK_ASSETS.filter((a) => {
      const q = search.toLowerCase();
      const matchSearch = !q || a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.location.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || a.status === statusFilter;
      const matchCat = categoryFilter === 'All' || a.category === categoryFilter;
      const matchDept = deptFilter === 'All' || a.department === deptFilter;
      return matchSearch && matchStatus && matchCat && matchDept;
    });
  }, [search, statusFilter, categoryFilter, deptFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleSelect = (id) => setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const toggleAll = () => setSelected(paginated.length === selected.length ? [] : paginated.map((a) => a.id));

  const statChips = [
    { label: 'Total', value: MOCK_ASSETS.length, color: 'bg-blue-50 text-blue-700' },
    { label: 'Active', value: MOCK_ASSETS.filter((a) => a.status === 'active').length, color: 'bg-emerald-50 text-emerald-700' },
    { label: 'Maintenance', value: MOCK_ASSETS.filter((a) => a.status === 'maintenance').length, color: 'bg-amber-50 text-amber-700' },
    { label: 'Critical', value: MOCK_ASSETS.filter((a) => a.status === 'critical').length, color: 'bg-red-50 text-red-700' },
  ];

  return (
    <DashboardLayout title="Assets" role="admin">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Assets</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage and track all enterprise assets</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Upload className="w-4 h-4" /> Import
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg gradient-brand shadow-brand hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Add Asset
          </button>
        </div>
      </div>

      {/* Stat Chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {statChips.map((chip) => (
          <span key={chip.label} className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold ${chip.color}`}>
            <Package className="w-3.5 h-3.5" /> {chip.label}: {chip.value}
          </span>
        ))}
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-4 mb-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
              placeholder="Search assets by name, ID, location..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          </div>
          {[
            { label: 'Status', value: statusFilter, options: STATUSES, onChange: (v) => { setStatusFilter(v); setPage(1); } },
            { label: 'Category', value: categoryFilter, options: CATEGORIES_FILTER, onChange: (v) => { setCategoryFilter(v); setPage(1); } },
            { label: 'Department', value: deptFilter, options: DEPARTMENTS, onChange: (v) => { setDeptFilter(v); setPage(1); } },
          ].map((f) => (
            <select
              key={f.label}
              value={f.value}
              onChange={(e) => f.onChange(e.target.value)}
              className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-300"
            >
              {f.options.map((o) => (
                <option key={o} value={o}>{o === 'All' ? `All ${f.label}s` : o}</option>
              ))}
            </select>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {selected.length > 0 && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-100 dark:border-blue-800 px-4 py-2.5 flex items-center gap-3">
            <span className="text-sm text-blue-700 font-medium">{selected.length} selected</span>
            <button className="text-xs text-blue-600 hover:underline">Export Selected</button>
            <button className="text-xs text-red-600 hover:underline">Delete Selected</button>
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
                {['Asset ID', 'Name & Category', 'Location', 'Status', 'Health', 'Last Maintenance', 'Next Due', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider py-3 px-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <Package className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-500 font-medium">No assets found</p>
                      <p className="text-slate-400 text-xs">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              ) : paginated.map((asset) => (
                <tr key={asset.id} className={`hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors ${selected.includes(asset.id) ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleSelect(asset.id)} className="text-slate-400 hover:text-slate-600">
                      {selected.includes(asset.id)
                        ? <CheckSquare className="w-4 h-4 text-blue-600" />
                        : <Square className="w-4 h-4" />
                      }
                    </button>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-xs font-mono font-semibold text-blue-600">{asset.id}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-medium text-slate-800 dark:text-slate-200 text-sm leading-snug">{asset.name}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{asset.category}</div>
                  </td>
                  <td className="py-3 px-3">
                    <div className="text-xs text-slate-600 dark:text-slate-400 max-w-[140px] truncate">{asset.location}</div>
                    <div className="text-xs text-slate-400">{asset.department}</div>
                  </td>
                  <td className="py-3 px-3"><StatusBadge status={asset.status} /></td>
                  <td className="py-3 px-3 min-w-[100px]"><HealthBar score={asset.healthScore} /></td>
                  <td className="py-3 px-3">
                    <span className="text-xs text-slate-600 dark:text-slate-400">{formatDate(asset.lastMaintenance)}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      {formatDate(asset.nextMaintenance)}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1">
                      <Link href={`/admin/assets/${asset.id}`} className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 transition-colors" title="View">
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                      <button className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-600 transition-colors" title="Edit">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 text-purple-600 transition-colors" title="QR Code">
                        <QrCode className="w-3.5 h-3.5" />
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
            Showing {filtered.length === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} assets
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${p === page ? 'gradient-brand text-white' : 'border border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-slate-50'}`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
