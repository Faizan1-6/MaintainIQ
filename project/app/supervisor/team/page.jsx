'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_TECHNICIANS } from '@/lib/mock-data';
import {
  Users, Plus, MoreVertical, Sliders, UserCheck, UserMinus,
  RefreshCw, Star, Clock, CheckCircle2, AlertCircle, ChevronDown,
  BarChart2, Mail, Phone, Shield
} from 'lucide-react';

const teamData = [
  {
    id: 1, name: 'Mike Rodriguez', avatar: 'MR', role: 'Senior Technician',
    email: 'mike.r@assetflow.com', phone: '+1 555-234-5678',
    assigned: 4, maxLoad: 6, availability: 'available', performance: 98,
    specialties: ['HVAC', 'Electrical'], rating: 4.9, jobsToday: 3,
  },
  {
    id: 2, name: 'Lisa Chen', avatar: 'LC', role: 'Technician',
    email: 'lisa.c@assetflow.com', phone: '+1 555-345-6789',
    assigned: 3, maxLoad: 5, availability: 'available', performance: 95,
    specialties: ['Electrical', 'Safety'], rating: 4.7, jobsToday: 3,
  },
  {
    id: 3, name: 'Omar Hassan', avatar: 'OH', role: 'Technician',
    email: 'omar.h@assetflow.com', phone: '+1 555-456-7890',
    assigned: 5, maxLoad: 6, availability: 'busy', performance: 88,
    specialties: ['Plumbing', 'Mechanical'], rating: 4.5, jobsToday: 2,
  },
  {
    id: 4, name: 'Priya Patel', avatar: 'PP', role: 'Senior Technician',
    email: 'priya.p@assetflow.com', phone: '+1 555-567-8901',
    assigned: 2, maxLoad: 6, availability: 'available', performance: 100,
    specialties: ['HVAC', 'Mechanical', 'Safety'], rating: 5.0, jobsToday: 2,
  },
  {
    id: 5, name: 'James Wu', avatar: 'JW', role: 'Junior Technician',
    email: 'james.w@assetflow.com', phone: '+1 555-678-9012',
    assigned: 6, maxLoad: 6, availability: 'overloaded', performance: 72,
    specialties: ['IT', 'Electrical'], rating: 4.0, jobsToday: 1,
  },
];

const availabilityConfig = {
  available: { label: 'Available', cls: 'status-resolved' },
  busy: { label: 'Busy', cls: 'status-pending' },
  overloaded: { label: 'Overloaded', cls: 'status-critical' },
  off: { label: 'Off Today', cls: 'bg-slate-100 text-slate-500' },
};

export default function TeamPage() {
  const [openMenu, setOpenMenu] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [reassignTarget, setReassignTarget] = useState(null);

  const totalAssigned = teamData.reduce((s, m) => s + m.assigned, 0);
  const totalCapacity = teamData.reduce((s, m) => s + m.maxLoad, 0);

  return (
    <DashboardLayout title="Team Management" role="supervisor">
      <div className="space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Team Management</h1>
            <p className="text-sm text-slate-500">Manage workloads, availability, and performance</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 gradient-brand text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-blue-200"
          >
            <Plus className="w-4 h-4" /> Add Member
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Team Members', value: teamData.length, icon: Users, color: 'text-blue-600 bg-blue-50' },
            { label: 'Total Assigned', value: totalAssigned, icon: CheckCircle2, color: 'text-amber-600 bg-amber-50' },
            { label: 'Capacity Used', value: `${Math.round((totalAssigned / totalCapacity) * 100)}%`, icon: BarChart2, color: 'text-violet-600 bg-violet-50' },
            { label: 'Avg Performance', value: `${Math.round(teamData.reduce((s, m) => s + m.performance, 0) / teamData.length)}%`, icon: Star, color: 'text-emerald-600 bg-emerald-50' },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card p-4 card-hover">
                <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Workload Balance */}
        <div className="glass-card p-5">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
            <Sliders className="w-4 h-4 text-blue-600" /> Workload Balance
          </h2>
          <div className="space-y-3">
            {teamData.map(member => {
              const pct = Math.round((member.assigned / member.maxLoad) * 100);
              return (
                <div key={member.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {member.avatar}
                  </div>
                  <div className="w-28 shrink-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{member.name.split(' ')[0]}</p>
                    <p className="text-xs text-slate-400">{member.assigned}/{member.maxLoad} jobs</p>
                  </div>
                  <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        pct >= 100 ? 'bg-red-500' : pct >= 80 ? 'bg-amber-400' : 'bg-blue-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className={`text-xs font-semibold w-10 text-right ${
                    pct >= 100 ? 'text-red-600' : pct >= 80 ? 'text-amber-600' : 'text-blue-600'
                  }`}>{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Table */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" /> Team Members
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  {['Member', 'Role', 'Workload', 'Availability', 'Performance', 'Rating', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {teamData.map(member => {
                  const avail = availabilityConfig[member.availability];
                  return (
                    <tr key={member.id} className="hover:bg-blue-50/20 transition-colors group">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center text-white text-sm font-bold shrink-0">
                            {member.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-800">{member.name}</p>
                            <div className="flex items-center gap-1 mt-0.5">
                              {member.specialties.slice(0, 2).map(s => (
                                <span key={s} className="text-xs bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded">{s}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-sm text-slate-600">{member.role}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                member.assigned >= member.maxLoad ? 'bg-red-500' :
                                member.assigned >= member.maxLoad * 0.8 ? 'bg-amber-400' : 'bg-blue-500'
                              }`}
                              style={{ width: `${Math.min((member.assigned / member.maxLoad) * 100, 100)}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-600">{member.assigned}/{member.maxLoad}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${avail.cls}`}>{avail.label}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                member.performance >= 95 ? 'bg-emerald-500' :
                                member.performance >= 80 ? 'bg-amber-400' : 'bg-red-400'
                              }`}
                              style={{ width: `${member.performance}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-slate-600">{member.performance}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-0.5">
                          <Star className={`w-3.5 h-3.5 ${member.rating >= 4.5 ? 'text-amber-400 fill-amber-400' : 'text-amber-300 fill-amber-200'}`} />
                          <span className="text-xs font-medium text-slate-700">{member.rating}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="relative flex items-center gap-1">
                          <button
                            onClick={() => setReassignTarget(member)}
                            className="text-xs text-blue-600 px-2 py-1 rounded hover:bg-blue-50 transition-colors font-medium flex items-center gap-1"
                          >
                            <RefreshCw className="w-3 h-3" /> Reassign
                          </button>
                          <button className="text-xs text-slate-400 px-2 py-1 rounded hover:bg-slate-50 transition-colors font-medium flex items-center gap-1">
                            <Mail className="w-3 h-3" /> Contact
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reassign Modal */}
        {reassignTarget && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
              <h3 className="font-bold text-slate-800 text-lg mb-1">Reassign Jobs</h3>
              <p className="text-sm text-slate-500 mb-4">
                Reassign all {reassignTarget.assigned} jobs from <strong>{reassignTarget.name}</strong> to:
              </p>
              <div className="space-y-2 mb-5">
                {teamData.filter(m => m.id !== reassignTarget.id && m.assigned < m.maxLoad).map(m => (
                  <button
                    key={m.id}
                    onClick={() => setReassignTarget(null)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all text-left"
                  >
                    <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center text-white text-xs font-bold">{m.avatar}</div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{m.name}</p>
                      <p className="text-xs text-slate-400">{m.assigned}/{m.maxLoad} jobs · {availabilityConfig[m.availability].label}</p>
                    </div>
                    <span className="ml-auto text-xs text-blue-600 font-medium">Select</span>
                  </button>
                ))}
              </div>
              <button onClick={() => setReassignTarget(null)} className="w-full py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Add Member Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
              <h3 className="font-bold text-slate-800 text-lg mb-4">Add Team Member</h3>
              <div className="space-y-3">
                <input placeholder="Full name" className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <input placeholder="Email address" className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <select className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option>Select role</option>
                  <option>Junior Technician</option>
                  <option>Technician</option>
                  <option>Senior Technician</option>
                </select>
              </div>
              <div className="flex gap-2 mt-5">
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 gradient-brand text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity">Add Member</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
