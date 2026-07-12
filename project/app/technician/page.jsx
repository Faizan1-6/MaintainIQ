'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ASSETS, MOCK_ISSUES, MOCK_MAINTENANCE_SCHEDULE, MOCK_NOTIFICATIONS, STATUS_CONFIG, PRIORITY_CONFIG } from '@/lib/mock-data';
import { formatDate, formatDateTime, timeAgo } from '@/lib/constants';
import {
  Wrench, Clock, CheckCircle2, Star, ChevronRight, Play,
  Package, AlertTriangle, Calendar, Zap, Upload, Timer,
  MapPin, ArrowRight, Bell, TrendingUp, Circle
} from 'lucide-react';

const stats = [
  { label: 'Assigned Jobs', value: '4', icon: Wrench, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+1 from yesterday' },
  { label: 'Due Today', value: '2', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Urgent attention' },
  { label: 'Completed This Week', value: '12', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+3 vs last week' },
  { label: 'Avg Rating', value: '4.9/5', icon: Star, color: 'text-purple-600', bg: 'bg-purple-50', trend: '↑ 0.2 this month' },
];

const assignedJobs = [
  { id: 'WO-2401', asset: 'HVAC Unit B-12', issue: 'Cooling failure', priority: 'critical', due: '10:00 AM', status: 'in_progress', location: 'Floor 3, Zone B' },
  { id: 'WO-2402', asset: 'Elevator #3', issue: 'Routine inspection', priority: 'medium', due: '2:00 PM', status: 'pending', location: 'Main Building' },
  { id: 'WO-2403', asset: 'Generator G-01', issue: 'Oil level check', priority: 'low', due: '4:00 PM', status: 'pending', location: 'Basement' },
  { id: 'WO-2404', asset: 'Fire Suppression A', issue: 'Sensor malfunction', priority: 'high', due: '3:30 PM', status: 'pending', location: 'Server Room' },
];

const scheduleItems = [
  { time: '08:00', title: 'Daily briefing', type: 'meeting', color: 'bg-slate-400' },
  { time: '09:00', title: 'HVAC Unit B-12 — Cooling failure', type: 'critical', color: 'bg-red-500' },
  { time: '11:00', title: 'Parts pickup — Warehouse D', type: 'logistics', color: 'bg-amber-500' },
  { time: '14:00', title: 'Elevator #3 — Routine inspection', type: 'maintenance', color: 'bg-blue-500' },
  { time: '15:30', title: 'Fire Suppression A — Sensor check', type: 'high', color: 'bg-orange-500' },
  { time: '16:00', title: 'Generator G-01 — Oil check', type: 'low', color: 'bg-emerald-500' },
  { time: '17:00', title: 'Submit daily reports', type: 'admin', color: 'bg-slate-400' },
];

const partsInventory = [
  { name: 'HVAC Filter (16x20)', sku: 'HVF-1620', stock: 3, min: 5, unit: 'pcs' },
  { name: 'Lubricant Oil SAE 30', sku: 'LUB-030', stock: 8, min: 4, unit: 'qts' },
  { name: 'Circuit Breaker 20A', sku: 'CB-020A', stock: 1, min: 3, unit: 'pcs' },
];

const priorityColors = {
  critical: 'priority-critical',
  high: 'priority-high',
  medium: 'priority-medium',
  low: 'priority-low',
};

const statusColors = {
  in_progress: 'status-active',
  pending: 'status-pending',
  completed: 'status-resolved',
};

export default function TechnicianDashboard() {
  const [startedJobs, setStartedJobs] = useState(new Set());
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(new Date().toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    }));
  }, []);
  const handleStart = (id) => {
    setStartedJobs(prev => new Set([...prev, id]));
  };

  return (
    <DashboardLayout title="Technician Dashboard" role="technician">
      <div className="space-y-6">

        {/* Welcome Header */}
        <div className="gradient-brand rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-24 -translate-x-24" />
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Good morning, Mike! 👋</h1>
              <p className="text-blue-100 mt-1">{today}</p>
              <p className="text-blue-200 text-sm mt-2">You have <span className="text-white font-semibold">2 jobs due today</span> and <span className="text-white font-semibold">1 critical issue</span> requiring attention.</p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur rounded-xl px-4 py-3 text-center">
                <p className="text-2xl font-bold">4.9</p>
                <p className="text-xs text-blue-100">Rating</p>
              </div>
              <div className="bg-white/20 backdrop-blur rounded-xl px-4 py-3 text-center">
                <p className="text-2xl font-bold">98%</p>
                <p className="text-xs text-blue-100">SLA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card p-5 card-hover">
                <div className="flex items-start justify-between">
                  <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <span className="text-xs text-slate-400">{stat.trend}</span>
                </div>
                <p className="text-2xl font-bold text-slate-800 mt-3">{stat.value}</p>
                <p className="text-sm text-slate-500 mt-0.5">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Assigned Jobs */}
          <div className="lg:col-span-2 glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-blue-600" />
                My Assigned Jobs
              </h2>
              <Link href="/technician/jobs" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View all <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {assignedJobs.map((job) => (
                <div key={job.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono text-slate-400">{job.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColors[job.priority]}`}>
                        {job.priority}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[job.status]}`}>
                        {job.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="font-medium text-slate-800 text-sm mt-1">{job.asset}</p>
                    <p className="text-xs text-slate-500">{job.issue}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />{job.location}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />Due {job.due}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleStart(job.id)}
                    className={`shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
                      startedJobs.has(job.id)
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {startedJobs.has(job.id) ? (
                      <><CheckCircle2 className="w-3.5 h-3.5" /> Started</>
                    ) : (
                      <><Play className="w-3.5 h-3.5" /> Start Work</>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="glass-card p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-blue-600" />
              Today's Schedule
            </h2>
            <div className="relative">
              <div className="absolute left-[18px] top-2 bottom-2 w-px bg-slate-200" />
              <div className="space-y-3">
                {scheduleItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="relative z-10 shrink-0">
                      <div className={`w-3 h-3 rounded-full mt-1 ring-2 ring-white ${item.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-slate-400">{item.time}</p>
                      <p className="text-sm text-slate-700">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Parts & Inventory */}
          <div className="lg:col-span-2 glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                <Package className="w-4 h-4 text-blue-600" />
                Parts & Inventory
              </h2>
              <button className="text-xs text-blue-600 border border-blue-200 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors">
                Request Parts
              </button>
            </div>
            <div className="space-y-3">
              {partsInventory.map((part) => {
                const pct = Math.round((part.stock / (part.min * 2)) * 100);
                const isLow = part.stock < part.min;
                return (
                  <div key={part.sku} className="flex items-center gap-4 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                      <Package className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-800 truncate">{part.name}</p>
                        <span className={`text-xs font-semibold ml-2 ${isLow ? 'text-red-600' : 'text-emerald-600'}`}>
                          {isLow ? '⚠ Low Stock' : '✓ OK'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-mono">{part.sku}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${isLow ? 'bg-red-400' : 'bg-emerald-400'}`}
                            style={{ width: `${Math.min(pct, 100)}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500 shrink-0">{part.stock} {part.unit}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-card p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-blue-600" />
              Quick Actions
            </h2>
            <div className="space-y-2">
              {[
                { icon: Package, label: 'Report Parts Used', desc: 'Log consumed parts', color: 'text-blue-600 bg-blue-50' },
                { icon: Upload, label: 'Upload Evidence', desc: 'Add photos/docs', color: 'text-violet-600 bg-violet-50' },
                { icon: Timer, label: 'Log Time', desc: 'Record work hours', color: 'text-amber-600 bg-amber-50' },
                { icon: AlertTriangle, label: 'Escalate Issue', desc: 'Flag for supervisor', color: 'text-red-600 bg-red-50' },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    className="w-full flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group text-left"
                  >
                    <div className={`p-2 rounded-lg ${action.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{action.label}</p>
                      <p className="text-xs text-slate-500">{action.desc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 ml-auto group-hover:text-blue-400 transition-colors" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
