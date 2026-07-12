'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { formatDate } from '@/lib/constants';
import {
  User, Star, Award, Wrench, Clock, TrendingUp,
  Edit3, Save, X, CheckCircle2, Phone, Mail, MapPin, Calendar
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';

const profileData = {
  name: 'Mike Rodriguez',
  role: 'Senior Technician',
  department: 'Facilities & Maintenance',
  location: 'Main Campus, Building A',
  email: 'mike.r@assetflow.com',
  phone: '+1 (555) 234-5678',
  joined: '2021-06-15',
  avatar: 'MR',
  certifications: ['HVAC Certified', 'Electrical Safety', 'First Aid', 'ISO 9001', 'PMP'],
  stats: {
    jobsCompleted: 284,
    avgResolutionTime: '2.4h',
    rating: 4.9,
    slaRate: 98,
    currentStreak: 14,
    thisMonth: 28,
  }
};

const monthlyData = [
  { month: 'Oct', completed: 22, target: 20 },
  { month: 'Nov', completed: 19, target: 20 },
  { month: 'Dec', completed: 25, target: 20 },
  { month: 'Jan', completed: 24, target: 22 },
  { month: 'Feb', completed: 26, target: 22 },
  { month: 'Mar', completed: 28, target: 25 },
];

const ratingData = [
  { week: 'W1', rating: 4.7 },
  { week: 'W2', rating: 4.8 },
  { week: 'W3', rating: 4.9 },
  { week: 'W4', rating: 4.9 },
  { week: 'W5', rating: 5.0 },
  { week: 'W6', rating: 4.9 },
];

const recentJobs = [
  { id: 'WO-2395', title: 'Pump Station Leak', date: '2024-03-12', rating: 5, time: '1.5h' },
  { id: 'WO-2388', title: 'UPS Battery Replacement', date: '2024-03-10', rating: 5, time: '2.0h' },
  { id: 'WO-2381', title: 'Compressor Bearing', date: '2024-03-08', rating: 4.5, time: '3.2h' },
  { id: 'WO-2370', title: 'Boiler Pressure Check', date: '2024-03-06', rating: 5, time: '1.0h' },
];

export default function TechnicianProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: profileData.name,
    phone: profileData.phone,
    location: profileData.location,
  });

  const handleSave = () => setIsEditing(false);

  return (
    <DashboardLayout title="My Profile" role="technician">
      <div className="space-y-6">

        {/* Profile Card */}
        <div className="glass-card p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl gradient-brand flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-200">
                {profileData.avatar}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">{form.name}</h1>
                <p className="text-slate-500 mt-0.5">{profileData.role} · {profileData.department}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className={`w-4 h-4 ${i <= 4 ? 'text-amber-400 fill-amber-400' : 'text-amber-300 fill-amber-200'}`} />
                  ))}
                  <span className="text-sm font-medium text-slate-700 ml-1">{profileData.stats.rating}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                isEditing
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {isEditing ? <><Save className="w-4 h-4" /> Save</> : <><Edit3 className="w-4 h-4" /> Edit Profile</>}
            </button>
          </div>

          {/* Contact Info */}
          {isEditing ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Full Name</label>
                <input
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Phone</label>
                <input
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Location</label>
                <input
                  value={form.location}
                  onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2">
                <button onClick={() => setIsEditing(false)} className="text-sm px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center gap-1">
                  <X className="w-3.5 h-3.5" /> Cancel
                </button>
                <button onClick={handleSave} className="text-sm px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1">
                  <Save className="w-3.5 h-3.5" /> Save Changes
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              {[
                { icon: Mail, label: 'Email', value: profileData.email },
                { icon: Phone, label: 'Phone', value: form.phone },
                { icon: MapPin, label: 'Location', value: form.location },
                { icon: Calendar, label: 'Joined', value: profileData.joined },
              ].map(item => (
                <div key={item.label} className="p-3 rounded-lg bg-slate-50">
                  <div className="flex items-center gap-1.5 mb-1">
                    <item.icon className="w-3.5 h-3.5 text-slate-400" />
                    <p className="text-xs text-slate-400">{item.label}</p>
                  </div>
                  <p className="text-sm font-medium text-slate-700">{item.value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Certifications
            </p>
            <div className="flex flex-wrap gap-2">
              {profileData.certifications.map(cert => (
                <span key={cert} className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
                  <CheckCircle2 className="w-3 h-3" />{cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Total Completed', value: profileData.stats.jobsCompleted, icon: Wrench, color: 'text-blue-600 bg-blue-50' },
            { label: 'Avg Resolution', value: profileData.stats.avgResolutionTime, icon: Clock, color: 'text-amber-600 bg-amber-50' },
            { label: 'Avg Rating', value: `${profileData.stats.rating}/5`, icon: Star, color: 'text-yellow-600 bg-yellow-50' },
            { label: 'SLA Rate', value: `${profileData.stats.slaRate}%`, icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Day Streak', value: profileData.stats.currentStreak, icon: CheckCircle2, color: 'text-violet-600 bg-violet-50' },
            { label: 'This Month', value: profileData.stats.thisMonth, icon: Calendar, color: 'text-rose-600 bg-rose-50' },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card p-4 text-center card-hover">
                <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mx-auto mb-2`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Completions Chart */}
          <div className="glass-card p-5">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" /> Monthly Completions
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="target" fill="#e2e8f0" radius={[6, 6, 0, 0]} name="Target" />
                <Bar dataKey="completed" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Completed" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Rating Trend */}
          <div className="glass-card p-5">
            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-blue-600" /> Rating Trend (6 Weeks)
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={ratingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[4.5, 5.1]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="rating" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 4 }} name="Rating" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="glass-card p-5">
          <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600" /> Recent Completions
          </h2>
          <div className="space-y-2">
            {recentJobs.map(job => (
              <div key={job.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">{job.title}</p>
                  <p className="text-xs text-slate-400 font-mono">{job.id} · {job.date}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />{job.time}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className={`w-3 h-3 ${i <= job.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
