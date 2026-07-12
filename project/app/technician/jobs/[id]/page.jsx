'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { MOCK_ASSETS, STATUS_CONFIG, PRIORITY_CONFIG } from '@/lib/mock-data';
import { formatDateTime, timeAgo, formatCurrency } from '@/lib/constants';
import {
  ArrowLeft, Wrench, MapPin, Clock, CheckSquare, Square,
  Plus, Trash2, Upload, Camera, FileText, Play, Pause,
  StopCircle, Star, Activity, ChevronRight, AlertCircle,
  Package, User, Calendar, Tag, Cpu, X, Check
} from 'lucide-react';

const jobData = {
  id: 'WO-2401',
  title: 'HVAC Cooling Failure Repair',
  status: 'in_progress',
  priority: 'critical',
  asset: { id: 'AST-0012', name: 'HVAC Unit B-12', location: 'Floor 3, Zone B', category: 'HVAC', healthScore: 34 },
  description: 'Unit B-12 is reported to not produce cold air. Compressor cycling issue suspected. Tenant complaints escalated from facility manager. Unit serves 6 offices on floor 3.',
  reportedBy: 'Sarah Chen',
  reportedAt: '2024-03-14 08:30',
  assignedAt: '2024-03-14 09:15',
  dueAt: '2024-03-15 10:00',
};

const initialChecklist = [
  { id: 'c1', label: 'Diagnose root cause of cooling failure', done: true },
  { id: 'c2', label: 'Inspect refrigerant levels and pressure', done: true },
  { id: 'c3', label: 'Check compressor and electrical connections', done: false },
  { id: 'c4', label: 'Replace/repair faulty components', done: false },
  { id: 'c5', label: 'Test cooling performance post-repair', done: false },
  { id: 'c6', label: 'Document findings and take photos', done: false },
];

const initialParts = [
  { id: 'p1', name: 'Refrigerant R-410A', sku: 'REF-410A', qty: 2, unit: 'lbs', unitCost: 45 },
  { id: 'p2', name: 'Capacitor 45/5 MFD', sku: 'CAP-455', qty: 1, unit: 'pcs', unitCost: 28 },
];

const timelineEvents = [
  { time: '08:30', actor: 'Sarah Chen', action: 'Issue reported', type: 'report', icon: AlertCircle },
  { time: '09:15', actor: 'System', action: 'Work order WO-2401 created and assigned to Mike R.', type: 'assign', icon: User },
  { time: '09:20', actor: 'Mike R.', action: 'Job accepted and started', type: 'start', icon: Play },
  { time: '09:45', actor: 'Mike R.', action: 'Diagnosed: low refrigerant + capacitor failure', type: 'update', icon: Wrench },
  { time: '10:30', actor: 'Mike R.', action: 'Parts requested: R-410A x2, Capacitor x1', type: 'parts', icon: Package },
];

const resolutionTypes = [
  'Repaired',
  'Replaced Component',
  'Preventive Fix',
  'Temporary Fix — Follow-up Required',
  'Cannot Reproduce',
  'No Fault Found',
];

export default function JobDetailPage({ params }) {
  const [checklist, setChecklist] = useState(initialChecklist);
  const [parts, setParts] = useState(initialParts);
  const [showAddPart, setShowAddPart] = useState(false);
  const [newPart, setNewPart] = useState({ name: '', sku: '', qty: 1, unit: 'pcs', unitCost: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [timeLogs, setTimeLogs] = useState([
    { start: '09:20', end: '10:45', duration: '1h 25m', note: 'Diagnosis and parts request' }
  ]);
  const [notes, setNotes] = useState('');
  const [resolutionSummary, setResolutionSummary] = useState('');
  const [resolutionType, setResolutionType] = useState('Repaired');
  const [resolved, setResolved] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatElapsed = (s) => {
    const h = Math.floor(s / 3600).toString().padStart(2, '0');
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };

  const toggleCheck = (id) => setChecklist(cl => cl.map(c => c.id === id ? { ...c, done: !c.done } : c));

  const doneCount = checklist.filter(c => c.done).length;
  const totalCost = parts.reduce((sum, p) => sum + p.qty * p.unitCost, 0);

  const addPart = () => {
    if (!newPart.name) return;
    setParts(prev => [...prev, { ...newPart, id: `p${Date.now()}` }]);
    setNewPart({ name: '', sku: '', qty: 1, unit: 'pcs', unitCost: 0 });
    setShowAddPart(false);
  };

  const stopTimer = () => {
    setIsRunning(false);
    if (elapsed > 0) {
      const h = Math.floor(elapsed / 3600);
      const m = Math.floor((elapsed % 3600) / 60);
      const sessionTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      setTimeLogs(prev => [...prev, {
        start: sessionTime,
        end: sessionTime,
        duration: h > 0 ? `${h}h ${m}m` : `${m}m`,
        note: 'Work session',
      }]);
      setElapsed(0);
    }
  };

  const healthColor = jobData.asset.healthScore < 40 ? 'text-red-600 bg-red-50' : jobData.asset.healthScore < 70 ? 'text-amber-600 bg-amber-50' : 'text-emerald-600 bg-emerald-50';

  return (
    <DashboardLayout title="Work Order Detail" role="technician">
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Link href="/technician/jobs" className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <ArrowLeft className="w-4 h-4 text-slate-600" />
            </Link>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono text-slate-400">WO-2401</span>
                <span className="status-active text-xs px-2 py-0.5 rounded-full font-medium">In Progress</span>
                <span className="priority-critical text-xs px-2 py-0.5 rounded-full font-medium">Critical</span>
              </div>
              <h1 className="text-xl font-bold text-slate-800 mt-1">{jobData.title}</h1>
              <p className="text-sm text-slate-500 flex items-center gap-1 mt-0.5">
                <Clock className="w-3.5 h-3.5" />Due by {jobData.dueAt}
              </p>
            </div>
          </div>
          {resolved ? (
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 font-medium text-sm">
              <Check className="w-4 h-4" /> Resolved
            </div>
          ) : (
            <button
              onClick={() => setResolved(true)}
              className="gradient-brand text-white text-sm font-medium px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
            >
              Mark Resolved
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">

            {/* Asset Info */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Cpu className="w-4 h-4 text-blue-600" /> Asset Information
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Asset ID', value: jobData.asset.id, icon: Tag },
                  { label: 'Name', value: jobData.asset.name, icon: Wrench },
                  { label: 'Location', value: jobData.asset.location, icon: MapPin },
                  { label: 'Category', value: jobData.asset.category, icon: Cpu },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-lg bg-slate-50">
                    <p className="text-xs text-slate-400 mb-1">{item.label}</p>
                    <p className="text-sm font-medium text-slate-800">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3 p-3 rounded-lg border border-slate-100">
                <span className="text-sm text-slate-600">Health Score:</span>
                <span className={`text-sm font-bold px-2.5 py-1 rounded-lg ${healthColor}`}>
                  {jobData.asset.healthScore}/100 — Critical
                </span>
              </div>
            </div>

            {/* Issue Description */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-blue-600" /> Issue Description
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{jobData.description}</p>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
                <span>Reported by: <strong className="text-slate-700">{jobData.reportedBy}</strong></span>
                <span>At: <strong className="text-slate-700">{jobData.reportedAt}</strong></span>
              </div>
            </div>

            {/* Checklist */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-blue-600" /> Task Checklist
                </h2>
                <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                  {doneCount}/{checklist.length} complete
                </span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full mb-4 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${(doneCount / checklist.length) * 100}%` }}
                />
              </div>
              <div className="space-y-2">
                {checklist.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left ${
                      item.done
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {item.done
                      ? <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      : <Square className="w-4 h-4 text-slate-300 shrink-0" />
                    }
                    <span className={`text-sm ${item.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Parts Used */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Package className="w-4 h-4 text-blue-600" /> Parts Used
                </h2>
                <button
                  onClick={() => setShowAddPart(!showAddPart)}
                  className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Part
                </button>
              </div>

              {showAddPart && (
                <div className="mb-4 p-4 rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/30 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      placeholder="Part name"
                      value={newPart.name}
                      onChange={e => setNewPart(p => ({ ...p, name: e.target.value }))}
                      className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                    <input
                      placeholder="SKU / Part #"
                      value={newPart.sku}
                      onChange={e => setNewPart(p => ({ ...p, sku: e.target.value }))}
                      className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                    <input
                      type="number"
                      placeholder="Qty"
                      value={newPart.qty}
                      onChange={e => setNewPart(p => ({ ...p, qty: parseInt(e.target.value) || 1 }))}
                      className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                    <input
                      type="number"
                      placeholder="Unit cost ($)"
                      value={newPart.unitCost}
                      onChange={e => setNewPart(p => ({ ...p, unitCost: parseFloat(e.target.value) || 0 }))}
                      className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setShowAddPart(false)} className="text-sm px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600">Cancel</button>
                    <button onClick={addPart} className="text-sm px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Add Part</button>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left pb-2 text-xs font-medium text-slate-500">Part</th>
                      <th className="text-right pb-2 text-xs font-medium text-slate-500">Qty</th>
                      <th className="text-right pb-2 text-xs font-medium text-slate-500">Unit Cost</th>
                      <th className="text-right pb-2 text-xs font-medium text-slate-500">Total</th>
                      <th className="pb-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {parts.map((p) => (
                      <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50">
                        <td className="py-2.5">
                          <p className="font-medium text-slate-800">{p.name}</p>
                          <p className="text-xs text-slate-400 font-mono">{p.sku}</p>
                        </td>
                        <td className="py-2.5 text-right text-slate-600">{p.qty} {p.unit}</td>
                        <td className="py-2.5 text-right text-slate-600">${p.unitCost}</td>
                        <td className="py-2.5 text-right font-medium text-slate-800">${(p.qty * p.unitCost).toFixed(2)}</td>
                        <td className="py-2.5 text-right">
                          <button onClick={() => setParts(prev => prev.filter(x => x.id !== p.id))} className="text-slate-300 hover:text-red-500 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={3} className="pt-3 text-sm font-semibold text-slate-700 text-right">Total Parts Cost:</td>
                      <td className="pt-3 text-right font-bold text-slate-900">${totalCost.toFixed(2)}</td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Time Log */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-blue-600" /> Time Log
              </h2>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 mb-4">
                <div className="flex-1">
                  <p className="text-3xl font-mono font-bold text-slate-800">{formatElapsed(elapsed)}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{isRunning ? 'Timer running…' : 'Timer stopped'}</p>
                </div>
                <div className="flex items-center gap-2">
                  {!isRunning ? (
                    <button onClick={() => setIsRunning(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                      <Play className="w-4 h-4" /> Start
                    </button>
                  ) : (
                    <>
                      <button onClick={() => setIsRunning(false)} className="flex items-center gap-2 px-3 py-2 bg-amber-100 text-amber-700 rounded-lg text-sm font-medium hover:bg-amber-200 transition-colors">
                        <Pause className="w-4 h-4" /> Pause
                      </button>
                      <button onClick={stopTimer} className="flex items-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors">
                        <StopCircle className="w-4 h-4" /> Stop
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                {timeLogs.map((log, i) => (
                  <div key={i} className="flex items-center justify-between text-sm p-3 rounded-lg bg-slate-50">
                    <span className="text-slate-600">{log.note}</span>
                    <div className="flex items-center gap-3 text-slate-500">
                      <span>{log.start} – {log.end}</span>
                      <span className="font-medium text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded">{log.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Evidence Upload */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Upload className="w-4 h-4 text-blue-600" /> Evidence Upload
              </h2>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                  dragOver ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-center gap-3 mb-3">
                  <div className="p-3 rounded-xl bg-blue-50"><Camera className="w-6 h-6 text-blue-500" /></div>
                  <div className="p-3 rounded-xl bg-slate-100"><FileText className="w-6 h-6 text-slate-400" /></div>
                  <div className="p-3 rounded-xl bg-violet-50"><Upload className="w-6 h-6 text-violet-500" /></div>
                </div>
                <p className="text-sm font-medium text-slate-700">Drag & drop files here, or click to browse</p>
                <p className="text-xs text-slate-400 mt-1">Supports: JPG, PNG, PDF, MP4 — Max 50MB per file</p>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                  Browse Files
                </button>
              </div>
            </div>

            {/* Notes */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-blue-600" /> Internal Notes
              </h2>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Add notes, observations, or remarks about this job…"
                rows={4}
                className="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-slate-50"
              />
            </div>

            {/* Resolution */}
            <div className={`glass-card p-5 border-2 transition-all ${resolved ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200'}`}>
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-blue-600" /> Resolution
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Resolution Type</label>
                  <select
                    value={resolutionType}
                    onChange={e => setResolutionType(e.target.value)}
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    {resolutionTypes.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1 block">Resolution Summary</label>
                  <textarea
                    value={resolutionSummary}
                    onChange={e => setResolutionSummary(e.target.value)}
                    placeholder="Describe what was done to resolve this issue…"
                    rows={3}
                    className="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white"
                  />
                </div>
                <button
                  onClick={() => setResolved(true)}
                  className="w-full gradient-brand text-white font-medium py-2.5 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  {resolved ? 'Resolved ✓' : 'Mark as Resolved'}
                </button>
              </div>
            </div>
          </div>

          {/* Timeline Sidebar */}
          <div className="space-y-5">
            <div className="glass-card p-5 sticky top-4">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Activity className="w-4 h-4 text-blue-600" /> Activity Timeline
              </h2>
              <div className="relative">
                <div className="absolute left-[18px] top-2 bottom-2 w-px bg-slate-200" />
                <div className="space-y-4">
                  {timelineEvents.map((event, i) => {
                    const Icon = event.icon;
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div className="relative z-10 shrink-0 w-9 h-9 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5 text-blue-600" />
                        </div>
                        <div className="flex-1 pt-1">
                          <p className="text-xs font-semibold text-slate-800">{event.actor}</p>
                          <p className="text-xs text-slate-600 mt-0.5">{event.action}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{event.time}</p>
                        </div>
                      </div>
                    );
                  })}
                  {resolved && (
                    <div className="flex items-start gap-3">
                      <div className="relative z-10 shrink-0 w-9 h-9 rounded-full bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                      <div className="flex-1 pt-1">
                        <p className="text-xs font-semibold text-emerald-700">Issue Resolved</p>
                        <p className="text-xs text-slate-600 mt-0.5">{resolutionType}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Just now</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
