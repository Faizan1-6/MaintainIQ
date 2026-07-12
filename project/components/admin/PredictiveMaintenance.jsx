'use client';

import { useState } from 'react';
import { AlertTriangle, Calendar, Wrench, TrendingUp, CheckCircle, Clock, Zap } from 'lucide-react';
import { formatDate } from '@/lib/constants';

const RISK_CONFIG = {
  low: { label: 'Low Risk', color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', dot: 'bg-emerald-500', border: 'border-emerald-200 dark:border-emerald-800' },
  medium: { label: 'Medium Risk', color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', dot: 'bg-amber-500', border: 'border-amber-200 dark:border-amber-800' },
  high: { label: 'High Risk', color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20', dot: 'bg-orange-500', border: 'border-orange-200 dark:border-orange-800' },
  critical: { label: 'Critical Risk', color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20', dot: 'bg-red-500', border: 'border-red-200 dark:border-red-800' },
};

const DEFAULT_ASSET = {
  id: 'AST-004',
  name: 'HVAC Roof Unit D7',
  nextFailureDays: 12,
  confidence: 87,
  riskLevel: 'critical',
  riskEvents: [
    { date: '2025-01-20', event: 'Refrigerant leak progression', severity: 'critical' },
    { date: '2025-01-28', event: 'Compressor failure likelihood', severity: 'high' },
    { date: '2025-02-05', event: 'Full system shutdown risk', severity: 'critical' },
  ],
  recommendations: [
    { icon: Wrench, text: 'Schedule refrigerant recharge within 7 days', urgent: true },
    { icon: CheckCircle, text: 'Inspect condenser coils and clean fins', urgent: false },
    { icon: TrendingUp, text: 'Install vibration sensor for early detection', urgent: false },
  ],
};

export default function PredictiveMaintenance({ asset = DEFAULT_ASSET }) {
  const [scheduled, setScheduled] = useState(false);
  const risk = RISK_CONFIG[asset.riskLevel] || RISK_CONFIG.medium;

  return (
    <div className="glass-card rounded-2xl p-5 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-blue-500 flex-shrink-0" />
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">AI Prediction</span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{asset.name}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{asset.id}</p>
        </div>
        <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold ${risk.bg} ${risk.color} ${risk.border} flex-shrink-0 ml-2`}>
          <span className={`w-2 h-2 rounded-full animate-pulse ${risk.dot}`} />
          {risk.label}
        </div>
      </div>

      <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/10 dark:to-orange-900/10 border border-red-100 dark:border-red-800/30 rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-red-600 font-medium mb-1">Next Predicted Failure</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-red-700">{asset.nextFailureDays}</span>
              <span className="text-sm text-red-600 font-medium">days</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 mb-1">Confidence</p>
            <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">{asset.confidence}%</div>
            <div className="h-1 w-16 bg-slate-200 dark:bg-slate-700 rounded-full mt-1 ml-auto">
              <div className="h-full bg-red-500 rounded-full" style={{ width: `${asset.confidence}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5 uppercase tracking-wide">Risk Timeline</p>
        <div className="space-y-2">
          {asset.riskEvents.map((event, i) => {
            const sev = event.severity === 'critical' ? 'bg-red-500' : event.severity === 'high' ? 'bg-orange-500' : 'bg-amber-500';
            return (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2.5 h-2.5 rounded-full mt-0.5 flex-shrink-0 ${sev}`} />
                  {i < asset.riskEvents.length - 1 && <div className="w-0.5 h-5 bg-slate-200 dark:bg-slate-700 mt-1" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-snug">{event.event}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {formatDate(event.date)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2.5 uppercase tracking-wide">Recommendations</p>
        <div className="space-y-2">
          {asset.recommendations.map((rec, i) => {
            const RecIcon = rec.icon;
            return (
              <div key={i} className={`flex items-start gap-2.5 p-2.5 rounded-lg ${rec.urgent ? 'bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-800/30' : 'bg-slate-50 dark:bg-slate-800/50'}`}>
                <RecIcon className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${rec.urgent ? 'text-red-500' : 'text-slate-400'}`} />
                <span className="text-xs text-slate-600 dark:text-slate-400 leading-snug">{rec.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={() => setScheduled(true)}
        disabled={scheduled}
        className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
          scheduled
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
            : 'gradient-brand text-white shadow-brand hover:opacity-90'
        }`}
      >
        {scheduled ? (
          <span className="flex items-center justify-center gap-2"><CheckCircle className="w-4 h-4" /> Maintenance Scheduled</span>
        ) : (
          <span className="flex items-center justify-center gap-2"><Calendar className="w-4 h-4" /> Schedule Now</span>
        )}
      </button>
    </div>
  );
}
