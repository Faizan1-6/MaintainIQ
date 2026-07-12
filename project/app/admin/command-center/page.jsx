'use client';

import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_STATS } from '@/lib/mock-data';
import { timeAgo } from '@/lib/constants';
import {
  Activity, AlertTriangle, CheckCircle, Maximize2, Minimize2,
  Bell, X, Zap, Radio, MapPin, Building2,
  Wrench, Package, UserCheck, Eye, RefreshCw,
} from 'lucide-react';

const INITIAL_ACTIVITIES = [
  { id: 1, icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20', message: 'Critical: HVAC Roof Unit D7 refrigerant leak detected', time: new Date(Date.now() - 5 * 60000) },
  { id: 2, icon: Wrench, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', message: 'Mike Torres started work order WO-1042 — Air Compressor', time: new Date(Date.now() - 12 * 60000) },
  { id: 3, icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', message: 'ISS-006 resolved: Server rack cooling restored in 2h 15m', time: new Date(Date.now() - 30 * 60000) },
  { id: 4, icon: Package, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', message: 'Asset AST-008 status changed to Inactive — pending inspection', time: new Date(Date.now() - 45 * 60000) },
  { id: 5, icon: UserCheck, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', message: 'James Lee assigned to Conveyor Belt System E2 repair', time: new Date(Date.now() - 60 * 60000) },
  { id: 6, icon: Zap, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20', message: 'SLA breach warning: ISS-004 deadline in 2 hours', time: new Date(Date.now() - 90 * 60000) },
];

const NEW_ACTIVITY_POOL = [
  { icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20', message: 'New issue reported: CNC machine vibration on Building B' },
  { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', message: 'Work order WO-1039 completed by Lisa Wang' },
  { icon: Wrench, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', message: 'Scheduled maintenance started: Forklift Toyota 8FBN' },
  { icon: Package, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', message: 'Asset health score updated: Fire Suppression F1 → 95' },
  { icon: UserCheck, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', message: 'Sarah Chen checked in at Building B Workshop' },
  { icon: Bell, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20', message: 'Warranty expiry alert: Generator G3 expired 9 months ago' },
  { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', message: 'Conveyor belt realigned — production line resumed' },
];

const MAP_ASSETS = [
  { id: 'AST-001', name: 'Air Compressor A1', x: 18, y: 32, status: 'active', health: 92 },
  { id: 'AST-002', name: 'CNC Machine B3', x: 42, y: 48, status: 'maintenance', health: 61 },
  { id: 'AST-003', name: 'Forklift Toyota', x: 65, y: 62, status: 'active', health: 88 },
  { id: 'AST-004', name: 'HVAC Roof D7', x: 75, y: 18, status: 'critical', health: 34 },
  { id: 'AST-005', name: 'Conveyor Belt E2', x: 30, y: 70, status: 'active', health: 79 },
  { id: 'AST-006', name: 'Server Rack DC', x: 55, y: 28, status: 'active', health: 97 },
  { id: 'AST-007', name: 'Fire Suppression', x: 82, y: 55, status: 'active', health: 95 },
  { id: 'AST-008', name: 'Generator G3', x: 22, y: 55, status: 'inactive', health: 45 },
];

const STATUS_DOT = {
  active: 'bg-emerald-500',
  maintenance: 'bg-amber-500',
  critical: 'bg-red-500 animate-pulse',
  inactive: 'bg-slate-400',
};

const ZONES = [
  { name: 'Building A', assets: 145, issues: 3, status: 'normal' },
  { name: 'Building B', assets: 203, issues: 7, status: 'warning' },
  { name: 'Building C', assets: 89, issues: 1, status: 'normal' },
  { name: 'Building D', assets: 34, issues: 4, status: 'critical' },
  { name: 'Building E', assets: 178, issues: 2, status: 'normal' },
  { name: 'Data Center', assets: 67, issues: 0, status: 'normal' },
];

const ZONE_STATUS = {
  normal: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-800', dot: 'bg-emerald-500' },
  warning: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-800', dot: 'bg-amber-500' },
  critical: { bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-700 dark:text-red-400', border: 'border-red-200 dark:border-red-800', dot: 'bg-red-500 animate-pulse' },
};

export default function CommandCenterPage() {
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [liveStats, setLiveStats] = useState({
    active: MOCK_STATS.activeAssets,
    issues: MOCK_STATS.openIssues,
    critical: MOCK_STATS.criticalIssues,
    technicians: 14,
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [hoveredAsset, setHoveredAsset] = useState(null);
  const [idCounter, setIdCounter] = useState(100);
  const feedRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const template = NEW_ACTIVITY_POOL[Math.floor(Math.random() * NEW_ACTIVITY_POOL.length)];
      setIdCounter((c) => {
        const newId = c + 1;
        setActivities((prev) => [{ ...template, id: newId, time: new Date() }, ...prev.slice(0, 19)]);
        return newId;
      });
      setLiveStats((prev) => ({
        ...prev,
        issues: Math.max(0, prev.issues + (Math.random() > 0.7 ? 1 : 0)),
        technicians: 12 + Math.floor(Math.random() * 5),
      }));
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleFullscreen = () => {
    if (!isFullscreen) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
    setIsFullscreen((f) => !f);
  };

  const handleSendAlert = () => {
    setAlertOpen(false);
    setAlertMessage('');
  };

  return (
    <DashboardLayout title="Command Center" role="admin">
      {/* Emergency Alert Modal */}
      {alertOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card rounded-2xl p-6 w-full max-w-md shadow-2xl animate-in-up">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-red-600" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white">Send Emergency Alert</h3>
              </div>
              <button onClick={() => setAlertOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <p className="text-sm text-slate-500 mb-4">This will notify all on-duty technicians and supervisors immediately.</p>
            <textarea
              value={alertMessage}
              onChange={(e) => setAlertMessage(e.target.value)}
              placeholder="Describe the emergency situation…"
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500/20 resize-none h-24 mb-4"
            />
            <div className="flex items-center gap-3 justify-end">
              <button onClick={() => setAlertOpen(false)} className="px-4 py-2 text-sm text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleSendAlert}
                disabled={!alertMessage.trim()}
                className="px-4 py-2 text-sm font-semibold bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Alert
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">Live Operations</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Command Center</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAlertOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-red-200"
          >
            <Bell className="w-4 h-4" /> Emergency Alert
          </button>
          <button
            onClick={handleFullscreen}
            className="p-2 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4 text-slate-500" /> : <Maximize2 className="w-4 h-4 text-slate-500" />}
          </button>
        </div>
      </div>

      {/* Top Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[
          { icon: Activity, label: 'Active Assets', value: liveStats.active, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          { icon: AlertTriangle, label: 'Open Issues', value: liveStats.issues, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
          { icon: Zap, label: 'Critical', value: liveStats.critical, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
          { icon: UserCheck, label: 'On Duty', value: liveStats.technicians, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
        ].map((stat) => {
          const StatIcon = stat.icon;
          return (
            <div key={stat.label} className="glass-card rounded-2xl p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <StatIcon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <div className={`text-xl font-bold ${stat.color}`}>{stat.value.toLocaleString()}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Map + Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        {/* Map */}
        <div className="xl:col-span-2 glass-card rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500" />
              <h2 className="font-semibold text-slate-900 dark:text-white text-sm">Facility Asset Map</h2>
            </div>
            <div className="flex items-center gap-3 text-xs">
              {[
                { label: 'Active', color: 'bg-emerald-500' },
                { label: 'Maintenance', color: 'bg-amber-500' },
                { label: 'Critical', color: 'bg-red-500' },
                { label: 'Inactive', color: 'bg-slate-400' },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full ${l.color}`} />
                  <span className="text-slate-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-80 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-30" />
            <div className="absolute inset-6 border-2 border-slate-300 dark:border-slate-600 rounded-lg opacity-40" />
            {[
              { label: 'A', x: '8%', y: '20%', w: '20%', h: '35%' },
              { label: 'B', x: '32%', y: '30%', w: '22%', h: '40%' },
              { label: 'C', x: '57%', y: '45%', w: '18%', h: '30%' },
              { label: 'D', x: '68%', y: '10%', w: '15%', h: '28%' },
              { label: 'E', x: '20%', y: '60%', w: '25%', h: '28%' },
              { label: 'DC', x: '45%', y: '15%', w: '16%', h: '22%' },
            ].map((bld) => (
              <div
                key={bld.label}
                className="absolute border border-slate-400/50 dark:border-slate-500/50 bg-white/30 dark:bg-slate-700/30 rounded flex items-center justify-center"
                style={{ left: bld.x, top: bld.y, width: bld.w, height: bld.h }}
              >
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Bldg {bld.label}</span>
              </div>
            ))}

            {MAP_ASSETS.map((asset) => (
              <button
                key={asset.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${asset.x}%`, top: `${asset.y}%` }}
                onClick={() => setSelectedAsset(selectedAsset?.id === asset.id ? null : asset)}
                onMouseEnter={() => setHoveredAsset(asset)}
                onMouseLeave={() => setHoveredAsset(null)}
              >
                <div className={`w-4 h-4 rounded-full border-2 border-white shadow-md ${STATUS_DOT[asset.status]} transition-transform group-hover:scale-150`} />
                {hoveredAsset?.id === asset.id && (
                  <div className="absolute z-10 left-5 bottom-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 shadow-xl text-[10px] whitespace-nowrap pointer-events-none">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{asset.name}</p>
                    <p className="text-slate-500">Health: {asset.health}%</p>
                  </div>
                )}
              </button>
            ))}
          </div>

          {selectedAsset && (
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4 animate-in-up">
              <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${STATUS_DOT[selectedAsset.status].split(' ')[0]}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{selectedAsset.name}</p>
                <p className="text-xs text-slate-500">{selectedAsset.id} · Health: {selectedAsset.health}%</p>
              </div>
              <button className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> View Details
              </button>
              <button onClick={() => setSelectedAsset(null)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          )}
        </div>

        {/* Live Activity Feed */}
        <div className="glass-card rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-blue-500" />
              <h2 className="font-semibold text-slate-900 dark:text-white text-sm">Live Activity</h2>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-emerald-600 font-medium">Live</span>
            </div>
          </div>
          <div
            ref={feedRef}
            className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-2"
            style={{ maxHeight: '320px' }}
          >
            {activities.map((activity, i) => {
              const AIcon = activity.icon;
              return (
                <div
                  key={activity.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl ${i === 0 ? 'animate-in-up' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-lg ${activity.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <AIcon className={`w-3.5 h-3.5 ${activity.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">{activity.message}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{timeAgo(activity.time.toISOString())}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Zone Status Bar */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-500" />
            <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Zone Status</h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <RefreshCw className="w-3 h-3" /> Updated just now
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {ZONES.map((zone) => {
            const zs = ZONE_STATUS[zone.status];
            return (
              <div key={zone.name} className={`${zs.bg} ${zs.border} border rounded-xl p-3 text-center`}>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <span className={`w-2 h-2 rounded-full ${zs.dot}`} />
                  <span className={`text-xs font-bold ${zs.text}`}>{zone.name}</span>
                </div>
                <div className={`text-sm font-bold ${zs.text}`}>{zone.assets}</div>
                <div className="text-[10px] text-slate-400">assets</div>
                {zone.issues > 0 && (
                  <div className="text-[10px] font-semibold text-red-500 mt-0.5">{zone.issues} issue{zone.issues > 1 ? 's' : ''}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
