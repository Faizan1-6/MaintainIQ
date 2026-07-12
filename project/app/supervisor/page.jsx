'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_TECHNICIANS, MOCK_ISSUES } from '@/lib/mock-data';
import { formatDate, timeAgo } from '@/lib/constants';
import {
  Users, AlertTriangle, CheckCircle2, Clock, TrendingUp, ChevronRight,
  AlertCircle, ArrowUp, BarChart2, ShieldAlert, Target, Activity,
  ThumbsUp, ThumbsDown, User
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const teamMembers = [
  { id: 1, name: 'Mike Rodriguez', avatar: 'MR', assigned: 4, completed: 3, sla: 'on_track', performance: 98 },
  { id: 2, name: 'Lisa Chen', avatar: 'LC', assigned: 3, completed: 3, sla: 'on_track', performance: 95 },
  { id: 3, name: 'Omar Hassan', avatar: 'OH', assigned: 5, completed: 2, sla: 'at_risk', performance: 88 },
  { id: 4, name: 'Priya Patel', avatar: 'PP', assigned: 2, completed: 2, sla: 'on_track', performance: 100 },
  { id: 5, name: 'James Wu', avatar: 'JW', assigned: 6, completed: 1, sla: 'breached', performance: 72 },
];

const pendingApprovals = [
  { id: 'APP-0021', issue: 'ISS-0029 — Boiler pressure valve replacement', reporter: 'Sarah Chen', technician: 'Mike Rodriguez', solution: 'Replaced PRV and recalibrated system pressure', cost: 285, priority: 'high' },
  { id: 'APP-0020', issue: 'ISS-0026 — Elevator emergency sensor bypass', reporter: 'James Park', technician: 'Lisa Chen', solution: 'Rewired sensor module, tested all emergency stops', cost: 520, priority: 'critical' },
  { id: 'APP-0019', issue: 'ISS-0024 — AC compressor noise', reporter: 'Aisha Williams', technician: 'Omar Hassan', solution: 'Tightened mounting bolts and added vibration dampeners', cost: 65, priority: 'medium' },
];

const slaData = [
  { name: 'On Track', value: 22, color: '#10b981' },
  { name: 'At Risk', value: 6, color: '#f59e0b' },
  { name: 'Breached', value: 3, color: '#ef4444' },
];

const departments = [
  { name: 'Facilities', issues: 8, color: 'bg-red-100', textColor: 'text-red-700', intensity: 'high' },
  { name: 'IT & Networks', issues: 4, color: 'bg-orange-100', textColor: 'text-orange-700', intensity: 'medium' },
  { name: 'Operations', issues: 6, color: 'bg-amber-100', textColor: 'text-amber-700', intensity: 'medium-high' },
  { name: 'HR & Admin', issues: 2, color: 'bg-blue-50', textColor: 'text-blue-600', intensity: 'low' },
  { name: 'Finance', issues: 1, color: 'bg-slate-50', textColor: 'text-slate-500', intensity: 'very-low' },
  { name: 'Engineering', issues: 5, color: 'bg-yellow-100', textColor: 'text-yellow-700', intensity: 'medium' },
  { name: 'Logistics', issues: 3, color: 'bg-indigo-50', textColor: 'text-indigo-600', intensity: 'low-medium' },
  { name: 'Security', issues: 7, color: 'bg-rose-100', textColor: 'text-rose-700', intensity: 'high' },
];

const escalations = [
  { id: 'ESC-007', title: 'Server room cooling critical', from: 'Mike Rodriguez', time: '45m ago', priority: 'critical' },
  { id: 'ESC-006', title: 'Emergency generator failure', from: 'James Wu', time: '2h ago', priority: 'critical' },
  { id: 'ESC-005', title: 'Elevator entrapment sensor fault', from: 'Lisa Chen', time: '4h ago', priority: 'high' },
];

const slaConfig = {
  on_track: { label: 'On Track', cls: 'status-resolved' },
  at_risk: { label: 'At Risk', cls: 'status-pending' },
  breached: { label: 'Breached', cls: 'status-critical' },
};

export default function SupervisorDashboard() {
  const [approvalState, setApprovalState] = useState({});

  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  const handleApproval = (id, action) => {
    setApprovalState(prev => ({ ...prev, [id]: action }));
  };

  const pending = pendingApprovals.filter(a => !approvalState[a.id]);

  return (
    <DashboardLayout title="Supervisor Dashboard" role="supervisor">
      <div className="space-y-6">

        {/* Welcome Banner */}
        <div className="gradient-brand rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-white rounded-full" />
            <div className="absolute -bottom-16 -left-10 w-48 h-48 bg-white rounded-full" />
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Good morning, Supervisor! 👔</h1>
              {today && <p className="text-blue-100 mt-1">{today}</p>}
              <p className="text-blue-200 text-sm mt-2">
                <span className="text-white font-semibold">{pending.length} approvals</span> pending ·
                <span className="text-white font-semibold ml-1">3 SLA breaches</span> ·
                <span className="text-white font-semibold ml-1">2 escalations</span>
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3 shrink-0">
              {[
                { label: 'Team Size', value: '5' },
                { label: 'Open Issues', value: '31' },
                { label: 'SLA Rate', value: '71%' },
              ].map(stat => (
                <div key={stat.label} className="bg-white/20 backdrop-blur rounded-xl px-4 py-3 text-center">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-blue-100">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Performance Overview */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" /> Team Performance Today
            </h2>
            <Link href="/supervisor/team" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
              Manage team <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Technician</th>
                  <th className="text-center pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Assigned</th>
                  <th className="text-center pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Completed</th>
                  <th className="text-center pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">SLA Status</th>
                  <th className="text-center pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {teamMembers.map(member => {
                  const sla = slaConfig[member.sla];
                  return (
                    <tr key={member.id} className="hover:bg-blue-50/20 transition-colors">
                      <td className="py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {member.avatar}
                          </div>
                          <span className="text-sm font-medium text-slate-800">{member.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-center text-sm font-medium text-slate-700">{member.assigned}</td>
                      <td className="py-3 text-center text-sm font-medium text-slate-700">{member.completed}</td>
                      <td className="py-3 text-center">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${sla.cls}`}>{sla.label}</span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                member.performance >= 95 ? 'bg-emerald-500' :
                                member.performance >= 80 ? 'bg-amber-400' : 'bg-red-400'
                              }`}
                              style={{ width: `${member.performance}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-slate-600 w-8 text-right">{member.performance}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Pending Approvals */}
          <div className="lg:col-span-2 glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" /> Pending Approvals
                {pending.length > 0 && (
                  <span className="ml-1 bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full font-medium">
                    {pending.length}
                  </span>
                )}
              </h2>
              <Link href="/supervisor/approvals" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View all <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {pending.length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-10 h-10 text-emerald-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-400">All caught up! No pending approvals.</p>
                </div>
              ) : pending.map(item => (
                <div key={item.id} className="p-4 rounded-xl border border-slate-100 hover:border-blue-100 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-xs font-mono text-slate-400">{item.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          item.priority === 'critical' ? 'priority-critical' :
                          item.priority === 'high' ? 'priority-high' : 'priority-medium'
                        }`}>{item.priority}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-800">{item.issue}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Reporter: {item.reporter} · Technician: {item.technician}
                      </p>
                      <p className="text-xs text-slate-600 mt-1.5 bg-slate-50 p-2 rounded-lg">
                        <span className="font-medium">Solution: </span>{item.solution}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">Parts cost: <strong className="text-slate-700">${item.cost}</strong></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => handleApproval(item.id, 'approved')}
                      className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      onClick={() => handleApproval(item.id, 'rejected')}
                      className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors"
                    >
                      <ThumbsDown className="w-3.5 h-3.5" /> Reject
                    </button>
                    <Link href="/supervisor/approvals" className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 ml-1 transition-colors">
                      Review <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SLA Pie Chart */}
          <div className="space-y-5">
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-blue-600" /> SLA Summary
              </h2>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={slaData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                    {slaData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {slaData.map(d => (
                  <div key={d.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                      <span className="text-xs text-slate-600">{d.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-800">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Escalations */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
                <ShieldAlert className="w-4 h-4 text-red-500" /> Recent Escalations
              </h2>
              <div className="space-y-2">
                {escalations.map(esc => (
                  <div key={esc.id} className="flex items-start gap-2.5 p-2.5 rounded-lg border border-red-100 bg-red-50/30">
                    <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${esc.priority === 'critical' ? 'text-red-500' : 'text-orange-500'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-800">{esc.title}</p>
                      <p className="text-xs text-slate-500">from {esc.from} · {esc.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Department Heatmap */}
        <div className="glass-card p-5">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
            <BarChart2 className="w-4 h-4 text-blue-600" /> Department Issue Heatmap
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {departments.map(dept => (
              <div key={dept.name} className={`${dept.color} rounded-xl p-4 border border-current/10`}>
                <p className={`text-sm font-semibold ${dept.textColor}`}>{dept.name}</p>
                <p className={`text-2xl font-bold mt-1 ${dept.textColor}`}>{dept.issues}</p>
                <p className="text-xs mt-0.5 opacity-70">open issues</p>
                <div className="mt-2 h-1 bg-current/20 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-current/60`}
                    style={{ width: `${Math.min((dept.issues / 10) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
            <span>Intensity scale:</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 rounded-full bg-slate-100" />
              <span>Low</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 rounded-full bg-amber-200" />
              <span>Medium</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 rounded-full bg-red-300" />
              <span>High</span>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
