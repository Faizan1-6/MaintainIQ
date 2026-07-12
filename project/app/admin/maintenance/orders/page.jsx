'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ASSETS, MOCK_TECHNICIANS } from '@/lib/mock-data';
import { formatDate, formatCurrency } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import {
  Plus, Search, Filter, Wrench, Clock, DollarSign, User,
  Calendar, Eye, Edit2, CheckCircle2, ClipboardList, AlertTriangle,
  ChevronDown,
} from 'lucide-react';

const WORK_ORDERS = [
  { id: 'WO-001', assetId: 'AST-001', assetName: 'Industrial Air Compressor A1', assignedTo: 'Mike Torres', type: 'Corrective', scheduledDate: '2025-01-09', estimatedCost: 2400, status: 'in_progress', priority: 'critical' },
  { id: 'WO-002', assetId: 'AST-002', assetName: 'CNC Milling Machine B3', assignedTo: 'Sarah Chen', type: 'Inspection', scheduledDate: '2025-01-15', estimatedCost: 850, status: 'scheduled', priority: 'high' },
  { id: 'WO-003', assetId: 'AST-003', assetName: 'Forklift Toyota 8FBN', assignedTo: 'James Lee', type: 'Preventive', scheduledDate: '2025-03-01', estimatedCost: 780, status: 'scheduled', priority: 'medium' },
  { id: 'WO-004', assetId: 'AST-004', assetName: 'HVAC Roof Unit D7', assignedTo: null, type: 'Emergency', scheduledDate: '2025-01-09', estimatedCost: 3200, status: 'open', priority: 'critical' },
  { id: 'WO-005', assetId: 'AST-006', assetName: 'Server Rack - Primary DC', assignedTo: 'Tom Brady', type: 'Preventive', scheduledDate: '2025-06-10', estimatedCost: 420, status: 'scheduled', priority: 'low' },
  { id: 'WO-006', assetId: 'AST-005', assetName: 'Conveyor Belt System E2', assignedTo: 'James Lee', type: 'Corrective', scheduledDate: '2025-01-10', estimatedCost: 890, status: 'in_progress', priority: 'high' },
  { id: 'WO-007', assetId: 'AST-007', assetName: 'Fire Suppression System F1', assignedTo: 'Lisa Wang', type: 'Certification', scheduledDate: '2025-04-15', estimatedCost: 2400, status: 'scheduled', priority: 'medium' },
  { id: 'WO-008', assetId: 'AST-008', assetName: 'Electric Generator G3', assignedTo: 'Mike Torres', type: 'Inspection', scheduledDate: '2025-01-20', estimatedCost: 600, status: 'completed', priority: 'medium' },
];

const STATUS_CONF = {
  open: { label: 'Open', class: 'bg-blue-100 text-blue-700' },
  scheduled: { label: 'Scheduled', class: 'bg-slate-100 text-slate-600' },
  in_progress: { label: 'In Progress', class: 'bg-amber-100 text-amber-700' },
  completed: { label: 'Completed', class: 'bg-emerald-100 text-emerald-700' },
  cancelled: { label: 'Cancelled', class: 'bg-red-100 text-red-600' },
};

const PRIORITY_CONF = {
  low: { class: 'bg-slate-100 text-slate-500', dot: 'bg-slate-400' },
  medium: { class: 'bg-amber-50 text-amber-700', dot: 'bg-amber-400' },
  high: { class: 'bg-orange-50 text-orange-700', dot: 'bg-orange-500' },
  critical: { class: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
};

const TYPE_BADGE = {
  Preventive: 'bg-blue-100 text-blue-700',
  Corrective: 'bg-red-100 text-red-700',
  Inspection: 'bg-amber-100 text-amber-700',
  Certification: 'bg-purple-100 text-purple-700',
  Emergency: 'bg-rose-100 text-rose-700',
};

const MAINTENANCE_TYPES = ['Preventive', 'Corrective', 'Inspection', 'Certification', 'Emergency'];

export default function WorkOrdersPage() {
  const [orders, setOrders] = useState(WORK_ORDERS);
  const [statusFilter, setStatusFilter] = useState('All');
  const [techFilter, setTechFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [viewOrder, setViewOrder] = useState(null);
  const [form, setForm] = useState({
    assetId: '', assignedTo: '', type: 'Preventive', scheduledDate: '',
    estimatedCost: '', priority: 'medium', description: '',
  });

  const STATUSES = ['All', 'open', 'scheduled', 'in_progress', 'completed', 'cancelled'];
  const TECHS = ['All', ...MOCK_TECHNICIANS.map(t => t.name)];

  const filtered = orders.filter(o => {
    const q = search.toLowerCase();
    return (
      (o.assetName.toLowerCase().includes(q) || o.id.toLowerCase().includes(q)) &&
      (statusFilter === 'All' || o.status === statusFilter) &&
      (techFilter === 'All' || o.assignedTo === techFilter)
    );
  });

  const stats = {
    open: orders.filter(o => o.status === 'open').length,
    inProgress: orders.filter(o => o.status === 'in_progress').length,
    scheduled: orders.filter(o => o.status === 'scheduled').length,
    completed: orders.filter(o => o.status === 'completed').length,
  };

  function handleCreate() {
    const newOrder = {
      id: `WO-${String(orders.length + 1).padStart(3, '0')}`,
      assetId: form.assetId,
      assetName: MOCK_ASSETS.find(a => a.id === form.assetId)?.name || 'Unknown',
      assignedTo: form.assignedTo || null,
      type: form.type,
      scheduledDate: form.scheduledDate,
      estimatedCost: Number(form.estimatedCost) || 0,
      status: form.assignedTo ? 'scheduled' : 'open',
      priority: form.priority,
    };
    setOrders([newOrder, ...orders]);
    setShowCreateModal(false);
    setForm({ assetId: '', assignedTo: '', type: 'Preventive', scheduledDate: '', estimatedCost: '', priority: 'medium', description: '' });
  }

  function updateStatus(id, status) {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  }

  return (
    <DashboardLayout title="Work Orders" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Work Orders</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{orders.length} total work orders</p>
        </div>
        <Button className="gradient-brand text-white shadow-brand gap-2" onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4" /> Create Work Order
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Open', value: stats.open, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'In Progress', value: stats.inProgress, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
          { label: 'Scheduled', value: stats.scheduled, color: 'text-slate-600', bg: 'bg-slate-50 dark:bg-slate-800' },
          { label: 'Completed', value: stats.completed, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
        ].map(s => (
          <div key={s.label} className={`glass-card p-4 rounded-xl ${s.bg}`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search work orders..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {STATUSES.map(s => (
              <SelectItem key={s} value={s}>{s === 'All' ? 'All Statuses' : STATUS_CONF[s]?.label || s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={techFilter} onValueChange={setTechFilter}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Technician" />
          </SelectTrigger>
          <SelectContent>
            {TECHS.map(t => (
              <SelectItem key={t} value={t}>{t === 'All' ? 'All Technicians' : t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Work Orders Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Order ID</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Asset</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Type</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Technician</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Scheduled</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Cost</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Priority</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Status</th>
                <th className="text-left p-3 text-xs font-semibold text-slate-500 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {filtered.map(order => {
                const statusConf = STATUS_CONF[order.status] || STATUS_CONF.open;
                const prioConf = PRIORITY_CONF[order.priority] || PRIORITY_CONF.medium;
                return (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-3">
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{order.id}</span>
                    </td>
                    <td className="p-3">
                      <p className="font-medium text-slate-800 dark:text-white text-sm">{order.assetName}</p>
                      <p className="text-xs text-slate-400">{order.assetId}</p>
                    </td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_BADGE[order.type] || 'bg-slate-100 text-slate-600'}`}>
                        {order.type}
                      </span>
                    </td>
                    <td className="p-3">
                      {order.assignedTo ? (
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs flex items-center justify-center font-semibold">
                            {order.assignedTo.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="text-slate-700 dark:text-slate-200 text-sm">{order.assignedTo}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">Unassigned</span>
                      )}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300 text-sm">{formatDate(order.scheduledDate)}</td>
                    <td className="p-3 font-semibold text-slate-700 dark:text-slate-200 text-sm">{formatCurrency(order.estimatedCost)}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${prioConf.dot}`} />
                        <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${prioConf.class}`}>
                          {order.priority.charAt(0).toUpperCase() + order.priority.slice(1)}
                        </span>
                      </div>
                    </td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusConf.class}`}>
                        {statusConf.label}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <button
                          onClick={() => setViewOrder(order)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-600 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {order.status === 'scheduled' && (
                          <button
                            onClick={() => updateStatus(order.id, 'in_progress')}
                            className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-slate-400 hover:text-amber-600 transition-colors"
                            title="Start"
                          >
                            <Clock className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {order.status === 'in_progress' && (
                          <button
                            onClick={() => updateStatus(order.id, 'completed')}
                            className="p-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-slate-400 hover:text-emerald-600 transition-colors"
                            title="Complete"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <ClipboardList className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p>No work orders found</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Work Order Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-blue-600" /> Create Work Order
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label className="text-sm font-medium">Asset</Label>
              <Select value={form.assetId} onValueChange={v => setForm({ ...form, assetId: v })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select asset..." />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_ASSETS.map(a => (
                    <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-medium">Type</Label>
                <Select value={form.type} onValueChange={v => setForm({ ...form, type: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MAINTENANCE_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Priority</Label>
                <Select value={form.priority} onValueChange={v => setForm({ ...form, priority: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {['low', 'medium', 'high', 'critical'].map(p => (
                      <SelectItem key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-medium">Scheduled Date</Label>
                <Input
                  type="date"
                  className="mt-1.5"
                  value={form.scheduledDate}
                  onChange={e => setForm({ ...form, scheduledDate: e.target.value })}
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Estimated Cost ($)</Label>
                <Input
                  type="number"
                  placeholder="0"
                  className="mt-1.5"
                  value={form.estimatedCost}
                  onChange={e => setForm({ ...form, estimatedCost: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium">Assign Technician (optional)</Label>
              <Select value={form.assignedTo} onValueChange={v => setForm({ ...form, assignedTo: v })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Unassigned" />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_TECHNICIANS.map(t => (
                    <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium">Description</Label>
              <Textarea
                className="mt-1.5 resize-none"
                rows={3}
                placeholder="Work order details..."
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button
              className="gradient-brand text-white"
              onClick={handleCreate}
              disabled={!form.assetId || !form.scheduledDate}
            >
              Create Work Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Order Modal */}
      {viewOrder && (
        <Dialog open={!!viewOrder} onOpenChange={() => setViewOrder(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{viewOrder.id} — {viewOrder.type}</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 py-2">
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <span className="text-sm text-slate-500">Asset</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-white">{viewOrder.assetName}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <span className="text-sm text-slate-500">Technician</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-white">{viewOrder.assignedTo || 'Unassigned'}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <span className="text-sm text-slate-500">Scheduled Date</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-white">{formatDate(viewOrder.scheduledDate)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <span className="text-sm text-slate-500">Estimated Cost</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-white">{formatCurrency(viewOrder.estimatedCost)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <span className="text-sm text-slate-500">Status</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_CONF[viewOrder.status]?.class}`}>
                  {STATUS_CONF[viewOrder.status]?.label}
                </span>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setViewOrder(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
}
