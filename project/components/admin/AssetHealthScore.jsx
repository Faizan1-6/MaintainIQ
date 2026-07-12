'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getHealthLabel, HEALTH_SCORE_COLORS } from '@/lib/constants';

const FACTOR_COLORS = {
  excellent: '#10B981',
  good: '#3B82F6',
  fair: '#F59E0B',
  poor: '#EF4444',
};

export default function AssetHealthScore({ score = 78, trend = 2.4, factors = [] }) {
  const label = getHealthLabel(score);
  const colors = HEALTH_SCORE_COLORS[label];
  const hex = FACTOR_COLORS[label];

  const defaultFactors = [
    { name: 'Uptime', value: 94 },
    { name: 'Maintenance Compliance', value: 82 },
    { name: 'Age Factor', value: 70 },
    { name: 'Usage Load', value: 65 },
    { name: 'Incident Rate', value: 88 },
  ];
  const displayFactors = factors.length ? factors : defaultFactors;

  const strokePct = (score / 100) * 100;

  return (
    <div className="glass-card rounded-2xl p-5 card-hover">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-20 h-20 flex-shrink-0">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background: `conic-gradient(${hex} ${strokePct * 3.6}deg, #e2e8f0 0deg)`,
            }}
          >
            <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 flex flex-col items-center justify-center">
              <span className={`text-lg font-bold leading-none ${colors.text}`}>{score}</span>
              <span className="text-[10px] text-slate-400 leading-none mt-0.5">/ 100</span>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold mb-1.5 ${colors.light}`}>
            {label.charAt(0).toUpperCase() + label.slice(1)}
          </div>
          <div className="flex items-center gap-1">
            {trend > 0 ? (
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            ) : trend < 0 ? (
              <TrendingDown className="w-3.5 h-3.5 text-red-500" />
            ) : (
              <Minus className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span className={`text-xs font-semibold ${trend > 0 ? 'text-emerald-600' : trend < 0 ? 'text-red-600' : 'text-slate-500'}`}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
            <span className="text-xs text-slate-400">vs last month</span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {displayFactors.map((factor) => {
          const fLabel = getHealthLabel(factor.value);
          const fHex = FACTOR_COLORS[fLabel];
          return (
            <div key={factor.name}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-600 dark:text-slate-400">{factor.name}</span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{factor.value}%</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${factor.value}%`, backgroundColor: fHex }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
