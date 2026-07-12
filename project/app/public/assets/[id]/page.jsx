'use client';

import { useState, useEffect } from 'react';
import { MOCK_ASSETS } from '@/lib/mock-data';
import { ISSUE_CATEGORIES } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  QrCode, MapPin, CheckCircle2, AlertCircle, Package, Building2,
  Camera, Send, Clock, Tag, Phone, Info, ChevronRight,
} from 'lucide-react';

const STATUS_BADGE = {
  active: 'bg-emerald-100 text-emerald-700',
  inactive: 'bg-slate-100 text-slate-500',
  maintenance: 'bg-amber-100 text-amber-700',
  critical: 'bg-red-100 text-red-700',
};

export default function PublicAssetPage({ params }) {
  const assetId = params?.id || 'AST-001';
  const asset = MOCK_ASSETS.find(a => a.id === assetId) || MOCK_ASSETS[0];

  const [form, setForm] = useState({
    reporterName: '',
    reporterPhone: '',
    category: '',
    description: '',
    priority: 'medium',
  });
  const [scanTime, setScanTime] = useState('');

  useEffect(() => {
    setScanTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  }, []);

  const [submitted, setSubmitted] = useState(false);
  const [scanConfirmed, setScanConfirmed] = useState(true);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description.trim() || !form.reporterName.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-800 dark:text-white text-sm">AssetFlow</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <QrCode className="w-3.5 h-3.5" />
            QR Scan
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-5">
        {/* QR Scan Confirmation */}
        {scanConfirmed && (
          <div className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-xl text-sm text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>QR code scanned successfully {scanTime ? `— ${scanTime}` : ''}</span>
            <button onClick={() => setScanConfirmed(false)} className="ml-auto text-emerald-500 hover:text-emerald-700 text-xs">×</button>
          </div>
        )}

        {/* Asset Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          {/* Asset Photo Placeholder */}
          <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600">
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Package className="w-16 h-16 text-slate-400 dark:text-slate-500" />
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">Asset Photo</p>
            </div>
            <div className="absolute top-3 right-3">
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${STATUS_BADGE[asset.status] || STATUS_BADGE.inactive}`}>
                {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
              </span>
            </div>
            <div className="absolute bottom-3 left-3">
              <span className="text-xs bg-black/40 text-white backdrop-blur-sm rounded-lg px-2 py-1 font-mono">
                {asset.id}
              </span>
            </div>
          </div>

          <div className="p-5">
            <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{asset.name}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{asset.category} · {asset.model || 'N/A'}</p>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{asset.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Building2 className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Department</p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{asset.department}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Tag className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Serial No.</p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{asset.serialNo || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Last Maintenance</p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {asset.lastMaintenance
                      ? new Date(asset.lastMaintenance).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                      : 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {asset.status === 'critical' && (
              <div className="mt-4 flex items-center gap-2 p-2.5 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg text-xs text-red-700 dark:text-red-400">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                This asset has a critical issue. Maintenance team has been notified.
              </div>
            )}
          </div>
        </div>

        {/* Report Issue Form */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <h2 className="font-bold text-slate-800 dark:text-white">Report an Issue</h2>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">No login required — public report form</p>
          </div>

          {submitted ? (
            <div className="p-8 text-center">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">Issue Reported!</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                Your report has been submitted for <strong>{asset.name}</strong>.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                Our maintenance team will investigate and respond shortly.
              </p>
              <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-3 text-left">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Report Summary</p>
                <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Asset:</span>
                    <span>{asset.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Category:</span>
                    <span>{form.category || 'Not specified'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Reporter:</span>
                    <span>{form.reporterName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Time:</span>
                    <span>{scanTime || '—'}</span>
                  </div>
                </div>
              </div>
              <Button
                className="mt-4 w-full gradient-brand text-white"
                onClick={() => { setSubmitted(false); setForm({ reporterName: '', reporterPhone: '', category: '', description: '', priority: 'medium' }); }}
              >
                Report Another Issue
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-medium text-slate-500 mb-1.5 block">Your Name *</Label>
                  <Input
                    placeholder="John Smith"
                    value={form.reporterName}
                    onChange={e => setForm({ ...form, reporterName: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs font-medium text-slate-500 mb-1.5 block">Phone (optional)</Label>
                  <Input
                    placeholder="+1 (555) ..."
                    type="tel"
                    value={form.reporterPhone}
                    onChange={e => setForm({ ...form, reporterPhone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label className="text-xs font-medium text-slate-500 mb-1.5 block">Issue Category</Label>
                <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category..." />
                  </SelectTrigger>
                  <SelectContent>
                    {ISSUE_CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium text-slate-500 mb-1.5 block">Priority</Label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { value: 'low', label: 'Low', color: 'border-slate-300 bg-slate-50 text-slate-600' },
                    { value: 'medium', label: 'Medium', color: 'border-amber-300 bg-amber-50 text-amber-700' },
                    { value: 'high', label: 'High', color: 'border-orange-300 bg-orange-50 text-orange-700' },
                    { value: 'critical', label: 'Critical', color: 'border-red-300 bg-red-50 text-red-700' },
                  ].map(p => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => setForm({ ...form, priority: p.value })}
                      className={`py-1.5 text-xs font-semibold rounded-lg border-2 transition-all ${
                        form.priority === p.value
                          ? p.color + ' border-current'
                          : 'border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-500'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-xs font-medium text-slate-500 mb-1.5 block">Description *</Label>
                <Textarea
                  placeholder="Describe the issue you observed — what happened, when, and any relevant details..."
                  rows={4}
                  className="resize-none"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-xs text-blue-600 dark:text-blue-400">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                Your report will be submitted directly to the maintenance team. No account is needed.
              </div>

              <Button
                type="submit"
                className="w-full gradient-brand text-white shadow-brand gap-2"
                disabled={!form.reporterName.trim() || !form.description.trim()}
              >
                <Send className="w-4 h-4" /> Submit Issue Report
              </Button>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-slate-400 dark:text-slate-500 pb-4">
          Powered by <span className="font-semibold text-slate-500 dark:text-slate-400">AssetFlow</span> · Enterprise Asset Management
        </div>
      </div>
    </div>
  );
}
