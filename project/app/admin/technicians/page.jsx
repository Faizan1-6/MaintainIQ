'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_TECHNICIANS } from '@/lib/mock-data';
import { formatDate } from '@/lib/constants';
import {
  Plus, Phone, Mail, Star, Award, CheckCircle2, Clock, Briefcase,
  X, Users, Activity, Wrench, TrendingUp, Search, Filter,
} from 'lucide-react';

const AvailabilityBadge = ({ availability }) => {
  const map = {
    available: { label: 'Available', class: 'status-active' },
    busy: { label: 'Busy', class: 'status-maintenance' },
    off: { label: 'Off Duty', class: 'status-inactive' },
  };
  const cfg = map[availability] || map.available;
  return <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.class}`}>{cfg.label}</span>;
};

const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-slate-700'}`}
        />
      ))}
      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 ml-1">{rating}</span>
    </div>
  );
};

const AddTechnicianModal = ({ onClose }) => {
  const [form, setForm] = useState({ name: '', role: '', specialization: '', email: '', phone: '', department: '' });
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-semibold text-slate-900 dark:text-white">Add New Technician</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-3">
          {[
            { key: 'name', label: 'Full Name', placeholder: 'e.g. Alex Johnson' },
            { key: 'role', label: 'Role', placeholder: 'e.g. Senior Technician' },
            { key: 'specialization', label: 'Specialization', placeholder: 'e.g. Mechanical Systems' },
            { key: 'department', label: 'Department', placeholder: 'e.g. Maintenance' },
            { key: 'email', label: 'Email', placeholder: 'email@assetflow.com' },
            { key: 'phone', label: 'Phone', placeholder: '+1 (555) 000-0000' },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">{field.label}</label>
              <input
                value={form[field.key]}
                onChange={(e) => setForm((prev) => ({ ...prev, [field.key]: e.target.value }))}
                placeholder={field.placeholder}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100 dark:border-slate-800">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-white gradient-brand rounded-lg hover:opacity-90 transition-opacity">Add Technician</button>
        </div>
      </div>
    </div>
  );
};

export default function TechniciansPage() {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = MOCK_TECHNICIANS.filter((t) => {
    const q = search.toLowerCase();
    return !q || t.name.toLowerCase().includes(q) || t.specialization.toLowerCase().includes(q) || t.department.toLowerCase().includes(q);
  });

  const summaryStats = [
    { label: 'Total', value: MOCK_TECHNICIANS.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Available', value: MOCK_TECHNICIANS.filter((t) => t.availability === 'available').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'On Jobs', value: MOCK_TECHNICIANS.filter((t) => t.availability === 'busy').length, icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Avg Rating', value: (MOCK_TECHNICIANS.reduce((s, t) => s + t.rating, 0) / MOCK_TECHNICIANS.length).toFixed(1), icon: Star, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <DashboardLayout title="Technicians" role="admin">
      {showModal && <AddTechnicianModal onClose={() => setShowModal(false)} />}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Technicians</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage maintenance team members</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg gradient-brand shadow-brand hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" /> Add Technician
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {summaryStats.map((s) => (
          <div key={s.label} className="glass-card rounded-xl p-4 card-hover">
            <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center mb-2`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="glass-card rounded-xl p-4 mb-5">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
            placeholder="Search by name, specialization, department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Technician Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((tech) => (
          <div key={tech.id} className="glass-card rounded-2xl overflow-hidden card-hover group">
            {/* Card Header */}
            <div className="gradient-brand p-5 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-grid-pattern" />
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xl font-bold border-2 border-white/30 shadow-lg">
                    {tech.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-base">{tech.name}</h3>
                    <p className="text-blue-100 text-sm">{tech.role}</p>
                    <p className="text-blue-200 text-xs mt-0.5">{tech.specialization}</p>
                  </div>
                </div>
                <AvailabilityBadge availability={tech.availability} />
              </div>
            </div>

            {/* Card Body */}
            <div className="p-4 space-y-3">
              {/* Rating */}
              <div className="flex items-center justify-between">
                <StarRating rating={tech.rating} />
                <span className="text-xs text-slate-400">{tech.department}</span>
              </div>

              {/* Job Stats */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2.5 text-center">
                  <div className="text-lg font-bold text-blue-700">{tech.assignedJobs}</div>
                  <div className="text-xs text-slate-500">Assigned</div>
                </div>
                <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-2.5 text-center">
                  <div className="text-lg font-bold text-emerald-700">{tech.completedJobs}</div>
                  <div className="text-xs text-slate-500">Completed</div>
                </div>
              </div>

              {/* Performance Bar */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-slate-500">Performance</span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {Math.min(100, Math.round((tech.completedJobs / 220) * 100))}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="gradient-brand h-2 rounded-full transition-all"
                    style={{ width: `${Math.min(100, (tech.completedJobs / 220) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Certifications */}
              {tech.certifications?.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {tech.certifications.slice(0, 3).map((cert) => (
                    <span key={cert} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded flex items-center gap-1">
                      <Award className="w-2.5 h-2.5" /> {cert}
                    </span>
                  ))}
                  {tech.certifications.length > 3 && (
                    <span className="text-xs text-slate-400">+{tech.certifications.length - 3} more</span>
                  )}
                </div>
              )}

              {/* Contact */}
              <div className="space-y-1.5 pt-1 border-t border-slate-100 dark:border-slate-800">
                <a href={`mailto:${tech.email}`} className="flex items-center gap-2 text-xs text-slate-500 hover:text-blue-600 transition-colors">
                  <Mail className="w-3.5 h-3.5" /> {tech.email}
                </a>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Phone className="w-3.5 h-3.5" /> {tech.phone}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-1">
                <button className="flex-1 py-1.5 text-xs font-semibold text-white gradient-brand rounded-lg hover:opacity-90 transition-opacity">
                  View Profile
                </button>
                <button className="flex-1 py-1.5 text-xs font-semibold text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">
                  Assign Job
                </button>
                <button className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full glass-card rounded-2xl py-16 text-center">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No technicians found</p>
            <p className="text-slate-400 text-sm mt-1">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
