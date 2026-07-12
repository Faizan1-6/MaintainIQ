'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_MAINTENANCE_SCHEDULE, MOCK_ASSETS, MOCK_TECHNICIANS } from '@/lib/mock-data';
import { ASSET_CATEGORIES, formatDate, formatCurrency } from '@/lib/constants';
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
  Calendar, ChevronLeft, ChevronRight, Plus, AlertTriangle,
  Wrench, Clock, DollarSign, User, CheckCircle2, ClipboardList,
  Shield, Search, RotateCcw,
} from 'lucide-react';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const TYPE_COLORS = {
  Preventive: 'bg-blue-500',
  Inspection: 'bg-amber-500',
  Corrective: 'bg-red-500',
  Certification: 'bg-purple-500',
  Emergency: 'bg-rose-600',
};

const TYPE_BADGE = {
  Preventive: 'bg-blue-100 text-blue-700',
  Inspection: 'bg-amber-100 text-amber-700',
  Corrective: 'bg-red-100 text-red-700',
  Certification: 'bg-purple-100 text-purple-700',
  Emergency: 'bg-rose-100 text-rose-700',
};

const OVERDUE = [
  { id: 'OD-001', assetName: 'HVAC Roof Unit D7', type: 'Preventive', dueDate: '2024-12-10', daysOverdue: 29 },
  { id: 'OD-002', assetName: 'Electric Generator G3', type: 'Inspection', dueDate: '2024-12-20', daysOverdue: 19 },
];

const MAINTENANCE_TYPES = ['Preventive', 'Corrective', 'Inspection', 'Certification', 'Emergency'];

export default function MaintenancePage() {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    assetId: '', type: 'Preventive', scheduledDate: '', assignedTo: '',
    estimatedHours: '', estimatedCost: '', notes: '',
  });
  const [scheduled, setScheduled] = useState(MOCK_MAINTENANCE_SCHEDULE);

  function prevMonth() {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  }
  function nextMonth() {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  }

  // Build calendar grid
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const calCells = [];
  for (let i = 0; i < firstDay; i++) calCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calCells.push(d);
  while (calCells.length % 7 !== 0) calCells.push(null);

  // Map events to day numbers
  function getEventsForDay(day) {
    if (!day) return [];
    return scheduled.filter(m => {
      const d = new Date(m.scheduledDate);
      return d.getFullYear() === currentYear && d.getMonth() === currentMonth && d.getDate() === day;
    });
  }

  function handleSchedule() {
    const newEntry = {
      id: `MS-${String(scheduled.length + 1).padStart(3, '0')}`,
      assetId: form.assetId,
      assetName: MOCK_ASSETS.find(a => a.id === form.assetId)?.name || 'Unknown Asset',
      type: form.type,
      scheduledDate: form.scheduledDate,
      assignedTo: form.assignedTo,
      estimatedHours: Number(form.estimatedHours),
      estimatedCost: Number(form.estimatedCost),
      parts: [],
    };
    setScheduled([...scheduled, newEntry]);
    setShowModal(false);
    setForm({ assetId: '', type: 'Preventive', scheduledDate: '', assignedTo: '', estimatedHours: '', estimatedCost: '', notes: '' });
  }

  const totalCost = scheduled.reduce((s, m) => s + (m.estimatedCost || 0), 0);
  const totalHours = scheduled.reduce((s, m) => s + (m.estimatedHours || 0), 0);

  return (
    <DashboardLayout title="Maintenance Schedule" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Maintenance Schedule</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            {scheduled.length} scheduled · {formatCurrency(totalCost)} estimated cost · {totalHours}h total
          </p>
        </div>
        <Button className="gradient-brand text-white shadow-brand gap-2" onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4" /> Schedule Maintenance
        </Button>
      </div>

      {/* Overdue Alerts */}
      {OVERDUE.length > 0 && (
        <div className="mb-5 space-y-2">
          {OVERDUE.map(od => (
            <div key={od.id} className="flex items-center gap-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl">
              <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="text-sm font-medium text-red-800 dark:text-red-300">{od.assetName}</span>
                <span className="text-xs text-red-600 dark:text-red-400 ml-2">{od.type}</span>
              </div>
              <span className="text-xs font-bold text-red-600 dark:text-red-400 flex-shrink-0">{od.daysOverdue} days overdue</span>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white text-xs h-7 gap-1">
                <Plus className="w-3 h-3" /> Schedule Now
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="xl:col-span-2 glass-card p-5 rounded-xl">
          {/* Month nav */}
          <div className="flex items-center justify-between mb-5">
            <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <ChevronLeft className="w-4 h-4 text-slate-500" />
            </button>
            <h3 className="font-bold text-slate-800 dark:text-white">{MONTHS[currentMonth]} {currentYear}</h3>
            <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-1">
            {DAYS.map(d => (
              <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">{d}</div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {calCells.map((day, idx) => {
              const events = getEventsForDay(day);
              const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
              return (
                <div
                  key={idx}
                  className={`min-h-[72px] rounded-lg p-1.5 border transition-colors ${
                    day
                      ? isToday
                        ? 'border-blue-300 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-600'
                        : 'border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer'
                      : 'border-transparent'
                  }`}
                >
                  {day && (
                    <>
                      <span className={`text-xs font-semibold block text-center mb-1 ${
                        isToday ? 'text-blue-600' : 'text-slate-700 dark:text-slate-200'
                      }`}>{day}</span>
                      <div className="space-y-0.5">
                        {events.slice(0, 2).map(ev => (
                          <div
                            key={ev.id}
                            className={`text-white text-xs rounded px-1 py-0.5 truncate ${TYPE_COLORS[ev.type] || 'bg-slate-500'}`}
                            title={ev.assetName}
                          >
                            {ev.assetName.slice(0, 10)}
                          </div>
                        ))}
                        {events.length > 2 && (
                          <div className="text-xs text-slate-400 pl-1">+{events.length - 2}</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            {Object.entries(TYPE_COLORS).map(([type, color]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-sm ${color}`} />
                <span className="text-xs text-slate-500 dark:text-slate-400">{type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming List */}
        <div className="space-y-4">
          <div className="glass-card p-4 rounded-xl">
            <h3 className="font-semibold text-slate-800 dark:text-white text-sm mb-3 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-slate-500" /> Upcoming Maintenance
            </h3>
            <div className="space-y-3">
              {[...scheduled].sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate)).map(item => (
                <div key={item.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-xs font-semibold text-slate-800 dark:text-white leading-tight">{item.assetName}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 ${TYPE_BADGE[item.type] || 'bg-slate-100 text-slate-600'}`}>
                      {item.type}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="w-3 h-3" />
                      {formatDate(item.scheduledDate)}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <User className="w-3 h-3" />
                      <span className="truncate">{item.assignedTo}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3 h-3" />
                      {item.estimatedHours}h
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <DollarSign className="w-3 h-3" />
                      {formatCurrency(item.estimatedCost)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Maintenance Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-600" /> Schedule Maintenance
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
                <Label className="text-sm font-medium">Scheduled Date</Label>
                <Input
                  type="date"
                  className="mt-1.5"
                  value={form.scheduledDate}
                  onChange={e => setForm({ ...form, scheduledDate: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium">Assign Technician</Label>
              <Select value={form.assignedTo} onValueChange={v => setForm({ ...form, assignedTo: v })}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select technician..." />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_TECHNICIANS.map(t => (
                    <SelectItem key={t.id} value={t.name}>{t.name} — {t.specialization}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-medium">Estimated Hours</Label>
                <Input
                  type="number"
                  placeholder="e.g. 4"
                  className="mt-1.5"
                  value={form.estimatedHours}
                  onChange={e => setForm({ ...form, estimatedHours: e.target.value })}
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Estimated Cost ($)</Label>
                <Input
                  type="number"
                  placeholder="e.g. 1200"
                  className="mt-1.5"
                  value={form.estimatedCost}
                  onChange={e => setForm({ ...form, estimatedCost: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium">Notes</Label>
              <Textarea
                placeholder="Maintenance notes, special instructions..."
                className="mt-1.5 resize-none"
                rows={3}
                value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button
              className="gradient-brand text-white"
              onClick={handleSchedule}
              disabled={!form.assetId || !form.scheduledDate || !form.assignedTo}
            >
              Schedule Maintenance
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
