'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ISSUES } from '@/lib/mock-data';
import { DEPARTMENTS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Plus, Search, Edit2, Trash2, Users, AlertCircle, Star,
  BarChart3, CheckCircle2, TrendingUp, Building2, Mail, Phone,
  UserCog,
} from 'lucide-react';

const MOCK_SUPERVISORS = [
  {
    id: 'SUP-001',
    name: 'Sarah Mitchell',
    avatar: 'SM',
    email: 'sarah.mitchell@assetflow.com',
    phone: '+1 (555) 201-0001',
    department: 'Operations',
    teamSize: 8,
    openIssues: 12,
    resolvedThisMonth: 34,
    performanceScore: 94,
    status: 'active',
    joinDate: '2020-06-15',
    specialization: 'Manufacturing & Production',
  },
  {
    id: 'SUP-002',
    name: 'David Chen',
    avatar: 'DC',
    email: 'david.chen@assetflow.com',
    phone: '+1 (555) 201-0002',
    department: 'Facilities',
    teamSize: 5,
    openIssues: 7,
    resolvedThisMonth: 22,
    performanceScore: 88,
    status: 'active',
    joinDate: '2021-03-10',
    specialization: 'HVAC & Electrical Systems',
  },
  {
    id: 'SUP-003',
    name: 'Maria Rodriguez',
    avatar: 'MR',
    email: 'maria.rodriguez@assetflow.com',
    phone: '+1 (555) 201-0003',
    department: 'IT',
    teamSize: 6,
    openIssues: 3,
    resolvedThisMonth: 28,
    performanceScore: 97,
    status: 'active',
    joinDate: '2019-09-01',
    specialization: 'IT Infrastructure & Networks',
  },
  {
    id: 'SUP-004',
    name: 'James Thompson',
    avatar: 'JT',
    email: 'james.thompson@assetflow.com',
    phone: '+1 (555) 201-0004',
    department: 'Logistics',
    teamSize: 7,
    openIssues: 9,
    resolvedThisMonth: 19,
    performanceScore: 82,
    status: 'active',
    joinDate: '2022-01-20',
    specialization: 'Warehouse & Vehicle Fleet',
  },
];

const AVATAR_GRADIENTS = [
  'from-blue-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-purple-500 to-pink-600',
  'from-amber-500 to-orange-600',
];

function ScoreBar({ score }) {
  const color = score >= 90 ? 'bg-emerald-500' : score >= 75 ? 'bg-blue-500' : 'bg-amber-500';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full ${color} transition-all`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-xs font-bold text-slate-700 dark:text-slate-200 w-8 text-right">{score}%</span>
    </div>
  );
}

export default function SupervisorsPage() {
  const [supervisors, setSupervisors] = useState(MOCK_SUPERVISORS);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [selectedSup, setSelectedSup] = useState(null);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', department: 'Operations',
    specialization: '', teamSize: 5,
  });

  const filtered = supervisors.filter(s => {
    const q = search.toLowerCase();
    return (
      (s.name.toLowerCase().includes(q) || s.department.toLowerCase().includes(q)) &&
      (deptFilter === 'All' || s.department === deptFilter)
    );
  });

  function openAdd() {
    setSelectedSup(null);
    setForm({ name: '', email: '', phone: '', department: 'Operations', specialization: '', teamSize: 5 });
    setShowModal(true);
  }

  function handleSave() {
    if (selectedSup) {
      setSupervisors(supervisors.map(s => s.id === selectedSup.id ? { ...s, ...form } : s));
    } else {
      setSupervisors([...supervisors, {
        id: `SUP-${String(supervisors.length + 1).padStart(3, '0')}`,
        ...form,
        avatar: form.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
        openIssues: 0,
        resolvedThisMonth: 0,
        performanceScore: 85,
        status: 'active',
        joinDate: new Date().toISOString().split('T')[0],
      }]);
    }
    setShowModal(false);
  }

  function deleteSupervisor(id) {
    setSupervisors(supervisors.filter(s => s.id !== id));
  }

  // Assigned issues per supervisor (by department proxy)
  const getOpenIssuesForSup = (sup) =>
    MOCK_ISSUES.filter(i => i.department === sup.department && i.status !== 'resolved').length;

  return (
    <DashboardLayout title="Supervisors" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Supervisors</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            {supervisors.length} supervisors · {supervisors.reduce((s, x) => s + x.teamSize, 0)} team members
          </p>
        </div>
        <Button className="gradient-brand text-white shadow-brand gap-2" onClick={openAdd}>
          <Plus className="w-4 h-4" /> Add Supervisor
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search supervisors..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={deptFilter} onValueChange={setDeptFilter}>
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Departments</SelectItem>
            {DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Supervisor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-5">
        {filtered.map((sup, idx) => {
          const gradient = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length];
          const liveIssues = getOpenIssuesForSup(sup);
          return (
            <div key={sup.id} className="glass-card p-5 rounded-xl card-hover">
              {/* Top: Avatar + name + actions */}
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} text-white text-lg font-bold flex items-center justify-center flex-shrink-0 shadow-md`}>
                  {sup.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">{sup.name}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Building2 className="w-3 h-3 text-slate-400" />
                        <span className="text-xs text-slate-500 dark:text-slate-400">{sup.department}</span>
                        <span className="text-slate-300 dark:text-slate-600 mx-1">·</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{sup.specialization}</span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => { setSelectedSup(sup); setForm({ name: sup.name, email: sup.email, phone: sup.phone, department: sup.department, specialization: sup.specialization, teamSize: sup.teamSize }); setShowModal(true); }}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-600 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteSupervisor(sup.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-2">
                    <a href={`mailto:${sup.email}`} className="text-xs text-slate-400 hover:text-blue-600 flex items-center gap-1 transition-colors">
                      <Mail className="w-3 h-3" /> {sup.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <p className="text-xl font-bold text-blue-600">{sup.teamSize}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Team Size</p>
                </div>
                <div className="text-center p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <p className="text-xl font-bold text-amber-600">{liveIssues}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Open Issues</p>
                </div>
                <div className="text-center p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <p className="text-xl font-bold text-emerald-600">{sup.resolvedThisMonth}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Resolved</p>
                </div>
              </div>

              {/* Performance Score */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> Performance Score
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(star => (
                      <Star
                        key={star}
                        className={`w-3 h-3 ${star <= Math.round(sup.performanceScore / 20) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-slate-600'}`}
                      />
                    ))}
                  </div>
                </div>
                <ScoreBar score={sup.performanceScore} />
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <UserCog className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No supervisors found</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedSup ? 'Edit Supervisor' : 'Add Supervisor'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <Label className="text-sm font-medium">Full Name</Label>
              <Input className="mt-1.5" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. John Smith" />
            </div>
            <div>
              <Label className="text-sm font-medium">Email</Label>
              <Input className="mt-1.5" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="name@company.com" />
            </div>
            <div>
              <Label className="text-sm font-medium">Phone</Label>
              <Input className="mt-1.5" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+1 (555) ..." />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-medium">Department</Label>
                <Select value={form.department} onValueChange={v => setForm({ ...form, department: v })}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Team Size</Label>
                <Input className="mt-1.5" type="number" value={form.teamSize} onChange={e => setForm({ ...form, teamSize: Number(e.target.value) })} min={1} />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium">Specialization</Label>
              <Input className="mt-1.5" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} placeholder="e.g. HVAC & Electrical Systems" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button className="gradient-brand text-white" onClick={handleSave} disabled={!form.name.trim()}>
              {selectedSup ? 'Save Changes' : 'Add Supervisor'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
