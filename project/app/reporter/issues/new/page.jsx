'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ASSETS } from '@/lib/mock-data';
import {
  Search, ChevronRight, ChevronLeft, CheckCircle2, Upload,
  Camera, FileText, AlertCircle, Cpu, MapPin, Zap, Brain,
  Clock, ArrowRight, Check
} from 'lucide-react';

const assets = [
  { id: 'AST-0012', name: 'HVAC Unit B-12', location: 'Floor 3, Zone B', category: 'HVAC' },
  { id: 'AST-0003', name: 'Elevator #3', location: 'Main Building', category: 'Vertical Transport' },
  { id: 'AST-0019', name: 'Generator G-01', location: 'Basement', category: 'Power' },
  { id: 'AST-0027', name: 'Fire Suppression A', location: 'Server Room', category: 'Safety' },
  { id: 'AST-0031', name: 'Water Pump P-04', location: 'Utility Room', category: 'Plumbing' },
  { id: 'AST-0008', name: 'Air Compressor AC-2', location: 'Workshop', category: 'Mechanical' },
  { id: 'AST-0015', name: 'Boiler B-01', location: 'Plant Room', category: 'HVAC' },
  { id: 'AST-0022', name: 'Lighting System A', location: 'All Floors', category: 'Electrical' },
];

const categories = ['Mechanical', 'Electrical', 'HVAC', 'Plumbing', 'Safety', 'Structural', 'IT / Network', 'Other'];
const priorities = ['low', 'medium', 'high', 'critical'];

const priorityLabels = {
  low: { label: 'Low', desc: 'Can wait, no impact', color: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  medium: { label: 'Medium', desc: 'Moderate inconvenience', color: 'border-amber-200 bg-amber-50 text-amber-700' },
  high: { label: 'High', desc: 'Significant disruption', color: 'border-orange-200 bg-orange-50 text-orange-700' },
  critical: { label: 'Critical', desc: 'Safety risk / shutdown', color: 'border-red-200 bg-red-50 text-red-700' },
};

const steps = ['Select Asset', 'Issue Details', 'Evidence & Submit'];

function aiAnalysis(category, priority) {
  const times = { low: '3-5 business days', medium: '24-48 hours', high: '4-8 hours', critical: '1-2 hours' };
  const suggestions = {
    HVAC: { cat: 'HVAC', note: 'Potential compressor or refrigerant issue' },
    Electrical: { cat: 'Electrical', note: 'Check for tripped breakers first' },
    Mechanical: { cat: 'Mechanical', note: 'Lubrication or wear & tear likely' },
    Plumbing: { cat: 'Plumbing', note: 'May require immediate shut-off' },
    Safety: { cat: 'Safety', note: 'Safety issues are auto-escalated' },
  };
  return {
    suggestedPriority: priority || 'medium',
    category: suggestions[category]?.cat || category || 'General',
    note: suggestions[category]?.note || 'Standard diagnostic procedure applies',
    estimatedTime: times[priority] || times.medium,
    confidence: 87,
  };
}

export default function NewIssuePage() {
  const [step, setStep] = useState(1);
  const [assetSearch, setAssetSearch] = useState('');
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [form, setForm] = useState({
    title: '', category: '', priority: '', description: '', urgency: '', location: ''
  });
  const [showAI, setShowAI] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filteredAssets = assets.filter(a =>
    a.name.toLowerCase().includes(assetSearch.toLowerCase()) ||
    a.category.toLowerCase().includes(assetSearch.toLowerCase()) ||
    a.location.toLowerCase().includes(assetSearch.toLowerCase())
  );

  const ai = aiAnalysis(form.category, form.priority);

  const handleSubmit = () => setSubmitted(true);

  if (submitted) {
    return (
      <DashboardLayout title="Report Issue" role="reporter">
        <div className="max-w-lg mx-auto text-center py-16">
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Issue Reported!</h2>
          <p className="text-slate-500 mt-2 mb-2">Your issue has been submitted successfully.</p>
          <div className="glass-card p-4 mb-6 text-left">
            <p className="text-sm"><span className="text-slate-500">Issue ID:</span> <strong className="font-mono text-blue-600">ISS-0042</strong></p>
            <p className="text-sm mt-1"><span className="text-slate-500">Asset:</span> <strong>{selectedAsset?.name}</strong></p>
            <p className="text-sm mt-1"><span className="text-slate-500">Priority:</span> <strong className="capitalize">{form.priority}</strong></p>
            <p className="text-sm mt-1"><span className="text-slate-500">Expected resolution:</span> <strong>{ai.estimatedTime}</strong></p>
          </div>
          <div className="flex gap-3 justify-center">
            <a href="/reporter/issues/ISS-0042" className="flex items-center gap-2 gradient-brand text-white text-sm font-medium px-4 py-2.5 rounded-xl">
              Track Issue <ArrowRight className="w-4 h-4" />
            </a>
            <button onClick={() => setSubmitted(false)} className="flex items-center gap-2 border border-slate-200 text-slate-600 text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-slate-50">
              Report Another
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Report New Issue" role="reporter">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Progress Indicator */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between">
            {steps.map((label, i) => {
              const n = i + 1;
              const isActive = step === n;
              const isDone = step > n;
              return (
                <div key={label} className="flex items-center flex-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      isDone ? 'bg-emerald-500 text-white' :
                      isActive ? 'gradient-brand text-white shadow-lg shadow-blue-200' :
                      'bg-slate-100 text-slate-400'
                    }`}>
                      {isDone ? <Check className="w-4 h-4" /> : n}
                    </div>
                    <span className={`text-sm font-medium hidden sm:block ${isActive ? 'text-blue-600' : isDone ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-3 rounded-full transition-all ${isDone ? 'bg-emerald-400' : 'bg-slate-100'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 1: Asset Selection */}
        {step === 1 && (
          <div className="glass-card p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Select the Affected Asset</h2>
              <p className="text-sm text-slate-500 mt-1">Search for the asset that needs attention</p>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name, category, location…"
                value={assetSearch}
                onChange={e => setAssetSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {filteredAssets.map(asset => (
                <button
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset)}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all ${
                    selectedAsset?.id === asset.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                    <Cpu className="w-4 h-4 text-slate-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800">{asset.name}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />{asset.location}
                      <span className="ml-2 bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-xs">{asset.category}</span>
                    </p>
                  </div>
                  {selectedAsset?.id === asset.id && (
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                  )}
                </button>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => selectedAsset && setStep(2)}
                disabled={!selectedAsset}
                className="flex items-center gap-2 gradient-brand text-white text-sm font-medium px-5 py-2.5 rounded-xl disabled:opacity-40 hover:opacity-90 transition-opacity"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Issue Details */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="glass-card p-6 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Describe the Issue</h2>
                <p className="text-sm text-slate-500 mt-1">Asset: <strong>{selectedAsset?.name}</strong> · {selectedAsset?.location}</p>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 mb-1.5 block">Issue Title *</label>
                <input
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="Brief description of the problem"
                  className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1.5 block">Category *</label>
                  <select
                    value={form.category}
                    onChange={e => { setForm(f => ({ ...f, category: e.target.value })); setShowAI(false); }}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 mb-1.5 block">Urgency</label>
                  <select
                    value={form.urgency}
                    onChange={e => setForm(f => ({ ...f, urgency: e.target.value }))}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">How urgent?</option>
                    <option>Not urgent</option>
                    <option>Somewhat urgent</option>
                    <option>Very urgent</option>
                    <option>Emergency</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 mb-1.5 block">Priority</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {priorities.map(p => (
                    <button
                      key={p}
                      onClick={() => { setForm(f => ({ ...f, priority: p })); setShowAI(false); }}
                      className={`p-2.5 rounded-xl border-2 text-left transition-all ${
                        form.priority === p ? priorityLabels[p].color + ' border-current' : 'border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <p className="text-sm font-semibold capitalize">{p}</p>
                      <p className="text-xs mt-0.5 text-current opacity-70">{priorityLabels[p].desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 mb-1.5 block">Description *</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Describe what's happening, when it started, and any steps you've noticed…"
                  rows={4}
                  className="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white"
                />
              </div>

              <button
                onClick={() => form.category && form.description && setShowAI(true)}
                className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-blue-200 rounded-xl text-blue-600 text-sm font-medium hover:bg-blue-50 transition-colors"
              >
                <Brain className="w-4 h-4" /> Run AI Triage Analysis
              </button>
            </div>

            {/* AI Analysis Card */}
            {showAI && (
              <div className="glass-card p-5 border-2 border-blue-200 bg-gradient-to-br from-blue-50/50 to-violet-50/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-800">AI Analysis</h3>
                  <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{ai.confidence}% confidence</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="bg-white/80 rounded-xl p-3 border border-blue-100">
                    <p className="text-xs text-slate-500 mb-1">Suggested Priority</p>
                    <p className="font-semibold text-sm capitalize text-orange-600">{ai.suggestedPriority}</p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-3 border border-blue-100">
                    <p className="text-xs text-slate-500 mb-1">Category Match</p>
                    <p className="font-semibold text-sm text-blue-600">{ai.category}</p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-3 border border-blue-100">
                    <p className="text-xs text-slate-500 mb-1">Est. Resolution</p>
                    <p className="font-semibold text-sm text-emerald-600 flex items-center gap-1">
                      <Clock className="w-3 h-3" />{ai.estimatedTime}
                    </p>
                  </div>
                </div>
                <div className="mt-3 p-3 rounded-xl bg-white/60 border border-blue-100">
                  <p className="text-xs text-slate-600 flex items-start gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                    <span><strong>AI Note:</strong> {ai.note}</span>
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-between">
              <button onClick={() => setStep(1)} className="flex items-center gap-2 border border-slate-200 text-slate-600 text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <button
                onClick={() => form.title && form.description && setStep(3)}
                disabled={!form.title || !form.description}
                className="flex items-center gap-2 gradient-brand text-white text-sm font-medium px-5 py-2.5 rounded-xl disabled:opacity-40 hover:opacity-90 transition-opacity"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Evidence & Submit */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="glass-card p-6 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Evidence & Location</h2>
                <p className="text-sm text-slate-500 mt-1">Add photos, documents, and location details</p>
              </div>

              {/* File Upload */}
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1.5 block">Attach Evidence (optional)</label>
                <div
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={e => { e.preventDefault(); setDragOver(false); }}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                    dragOver ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex justify-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-blue-50"><Camera className="w-5 h-5 text-blue-500" /></div>
                    <div className="p-2.5 rounded-xl bg-slate-100"><FileText className="w-5 h-5 text-slate-400" /></div>
                    <div className="p-2.5 rounded-xl bg-violet-50"><Upload className="w-5 h-5 text-violet-500" /></div>
                  </div>
                  <p className="text-sm font-medium text-slate-700">Drag & drop files here</p>
                  <p className="text-xs text-slate-400 mt-1">JPG, PNG, PDF, MP4 — Max 20MB</p>
                  <button className="mt-3 px-4 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                    Browse Files
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 mb-1.5 block">Precise Location Notes</label>
                <input
                  value={form.location}
                  onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                  placeholder="e.g., Near window on south wall, 3rd cubicle from left…"
                  className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>

            {/* Summary */}
            <div className="glass-card p-5 border border-blue-100 bg-blue-50/30">
              <h3 className="font-semibold text-slate-800 mb-3 text-sm">Issue Summary</h3>
              <div className="space-y-1.5 text-sm">
                <div className="flex gap-2"><span className="text-slate-500 w-24 shrink-0">Asset:</span><span className="font-medium text-slate-800">{selectedAsset?.name}</span></div>
                <div className="flex gap-2"><span className="text-slate-500 w-24 shrink-0">Title:</span><span className="font-medium text-slate-800">{form.title}</span></div>
                <div className="flex gap-2"><span className="text-slate-500 w-24 shrink-0">Category:</span><span className="font-medium text-slate-800">{form.category}</span></div>
                <div className="flex gap-2"><span className="text-slate-500 w-24 shrink-0">Priority:</span><span className={`font-medium capitalize ${form.priority === 'critical' ? 'text-red-600' : form.priority === 'high' ? 'text-orange-600' : form.priority === 'medium' ? 'text-amber-600' : 'text-emerald-600'}`}>{form.priority || '—'}</span></div>
              </div>
            </div>

            <div className="flex justify-between">
              <button onClick={() => setStep(2)} className="flex items-center gap-2 border border-slate-200 text-slate-600 text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 gradient-brand text-white text-sm font-medium px-6 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-blue-200"
              >
                <CheckCircle2 className="w-4 h-4" /> Submit Issue
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
