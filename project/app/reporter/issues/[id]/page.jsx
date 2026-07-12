'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { formatDate, timeAgo } from '@/lib/constants';
import {
  ArrowLeft, AlertCircle, Clock, User, CheckCircle2, MessageSquare,
  Star, MapPin, Phone, Mail, ChevronRight, Activity, Cpu, Image,
  Send, FileText, CalendarDays, Wrench
} from 'lucide-react';

const issueData = {
  id: 'ISS-0041',
  title: 'HVAC not cooling in office 3B',
  status: 'in_progress',
  priority: 'critical',
  created: '2024-03-14 08:30',
  updated: '2024-03-14 11:00',
  asset: { id: 'AST-0012', name: 'HVAC Unit B-12', location: 'Floor 3, Zone B', category: 'HVAC' },
  description: 'The HVAC unit serving office 3B on the third floor has completely stopped producing cold air. The unit is running (making noise) but blowing warm/ambient temperature air. Reported by multiple staff members in the area. The issue started this morning around 7:30 AM.',
  technician: {
    name: 'Mike Rodriguez',
    role: 'Senior Technician',
    rating: 4.9,
    phone: '+1 (555) 234-5678',
    email: 'mike.r@assetflow.com',
    avatar: 'MR',
    jobsCompleted: 284,
  },
};

const statusSteps = [
  { key: 'created', label: 'Reported', date: '2024-03-14 08:30', desc: 'Issue submitted by you' },
  { key: 'assigned', label: 'Assigned', date: '2024-03-14 09:15', desc: 'Technician Mike R. assigned' },
  { key: 'in_progress', label: 'In Progress', date: '2024-03-14 09:20', desc: 'Technician began work' },
  { key: 'resolved', label: 'Resolved', date: null, desc: 'Awaiting resolution' },
];

const activeStepIndex = 2;

const activityLog = [
  { id: 1, type: 'status', actor: 'System', msg: 'Issue created and assigned tracking ID ISS-0041', time: '08:30', icon: Activity },
  { id: 2, type: 'assign', actor: 'Supervisor J. Park', msg: 'Assigned to Mike Rodriguez — Critical priority elevated', time: '09:15', icon: User },
  { id: 3, type: 'comment', actor: 'Mike Rodriguez', msg: 'On site. Initial diagnosis: refrigerant leak suspected. Running pressure test.', time: '09:45', icon: MessageSquare },
  { id: 4, type: 'update', actor: 'Mike Rodriguez', msg: 'Parts requested: Refrigerant R-410A x2 lbs. Estimated 1.5h to complete.', time: '10:30', icon: Wrench },
  { id: 5, type: 'comment', actor: 'You', msg: 'Any update on when it will be fixed? Office temperature is 82°F.', time: '10:55', icon: MessageSquare },
  { id: 6, type: 'comment', actor: 'Mike Rodriguez', msg: 'Parts arrived. Recharging refrigerant now. Should be cool within 30 minutes.', time: '11:00', icon: MessageSquare },
];

const typeColors = {
  status: 'bg-slate-100 text-slate-500',
  assign: 'bg-blue-100 text-blue-600',
  comment: 'bg-violet-100 text-violet-600',
  update: 'bg-amber-100 text-amber-600',
};

export default function IssueDetailPage({ params }) {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(activityLog);

  const handleAddComment = () => {
    if (!comment.trim()) return;
    setComments(prev => [...prev, {
      id: Date.now(),
      type: 'comment',
      actor: 'You',
      msg: comment,
      time: '—',
      icon: MessageSquare,
    }]);
    setComment('');
  };

  return (
    <DashboardLayout title="Issue Tracking" role="reporter">
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-start gap-3">
          <Link href="/reporter/issues" className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 mt-0.5 transition-colors">
            <ArrowLeft className="w-4 h-4 text-slate-600" />
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono text-slate-400">{issueData.id}</span>
              <span className="status-active text-xs px-2 py-0.5 rounded-full font-medium">In Progress</span>
              <span className="priority-critical text-xs px-2 py-0.5 rounded-full font-medium">Critical</span>
            </div>
            <h1 className="text-xl font-bold text-slate-800 mt-1">{issueData.title}</h1>
            <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Reported {issueData.created}
            </p>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="glass-card p-5">
          <h2 className="font-semibold text-slate-800 mb-5 flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-600" /> Issue Progress
          </h2>
          <div className="relative">
            {/* Track line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-100 z-0" />
            <div
              className="absolute top-5 left-0 h-0.5 bg-blue-500 z-0 transition-all"
              style={{ width: `${(activeStepIndex / (statusSteps.length - 1)) * 100}%` }}
            />
            <div className="flex justify-between relative z-10">
              {statusSteps.map((step, i) => {
                const isDone = i < activeStepIndex;
                const isActive = i === activeStepIndex;
                return (
                  <div key={step.key} className="flex flex-col items-center text-center w-1/4 px-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      isDone ? 'bg-blue-600 border-blue-600' :
                      isActive ? 'bg-white border-blue-500 shadow-lg shadow-blue-200' :
                      'bg-white border-slate-200'
                    }`}>
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : isActive ? (
                        <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
                      ) : (
                        <div className="w-3 h-3 rounded-full bg-slate-200" />
                      )}
                    </div>
                    <p className={`text-xs font-semibold mt-2 ${isDone || isActive ? 'text-slate-800' : 'text-slate-400'}`}>
                      {step.label}
                    </p>
                    {step.date ? (
                      <p className="text-xs text-slate-400 mt-0.5">{step.date}</p>
                    ) : (
                      <p className="text-xs text-slate-300 mt-0.5">Pending</p>
                    )}
                    <p className={`text-xs mt-0.5 hidden sm:block ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">

            {/* Asset Info */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Cpu className="w-4 h-4 text-blue-600" /> Asset Details
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Asset ID', value: issueData.asset.id },
                  { label: 'Name', value: issueData.asset.name },
                  { label: 'Location', value: issueData.asset.location },
                  { label: 'Category', value: issueData.asset.category },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-lg bg-slate-50">
                    <p className="text-xs text-slate-400">{item.label}</p>
                    <p className="text-sm font-medium text-slate-800 mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description & Evidence */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-blue-600" /> Description & Evidence
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{issueData.description}</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="p-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 text-center flex-1">
                  <Image className="w-6 h-6 text-slate-300 mx-auto mb-1" />
                  <p className="text-xs text-slate-400">No photos attached</p>
                </div>
              </div>
            </div>

            {/* Activity Log */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <MessageSquare className="w-4 h-4 text-blue-600" /> Activity Log
              </h2>
              <div className="space-y-3 mb-4">
                {comments.map((entry) => {
                  const Icon = entry.icon;
                  const isMe = entry.actor === 'You';
                  return (
                    <div key={entry.id} className={`flex items-start gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                      <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                        isMe ? 'gradient-brand text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {entry.actor.slice(0, 2).toUpperCase()}
                      </div>
                      <div className={`flex-1 ${isMe ? 'items-end' : ''}`}>
                        <div className={`p-3 rounded-xl text-sm ${
                          isMe
                            ? 'bg-blue-600 text-white'
                            : entry.type === 'comment'
                            ? 'bg-slate-50 border border-slate-100 text-slate-700'
                            : `${typeColors[entry.type]} text-xs`
                        }`}>
                          {!isMe && entry.type !== 'comment' && (
                            <p className="font-semibold text-xs mb-0.5">{entry.actor}</p>
                          )}
                          <p>{entry.msg}</p>
                        </div>
                        <p className={`text-xs text-slate-400 mt-1 ${isMe ? 'text-right' : ''}`}>
                          {!isMe && <><strong>{entry.actor}</strong> · </>}{entry.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add Comment */}
              <div className="flex gap-2 pt-3 border-t border-slate-100">
                <input
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddComment()}
                  placeholder="Add a comment or question…"
                  className="flex-1 text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
                <button
                  onClick={handleAddComment}
                  className="p-2.5 gradient-brand text-white rounded-xl hover:opacity-90 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Technician Card */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <User className="w-4 h-4 text-blue-600" /> Assigned Technician
              </h2>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
                  {issueData.technician.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{issueData.technician.name}</p>
                  <p className="text-xs text-slate-500">{issueData.technician.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className={`w-3 h-3 ${i <= 4 ? 'text-amber-400 fill-amber-400' : 'text-amber-200 fill-amber-200'}`} />
                    ))}
                    <span className="text-xs text-slate-600 ml-1 font-medium">{issueData.technician.rating}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <a href={`tel:${issueData.technician.phone}`} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 transition-colors text-sm text-slate-700">
                  <Phone className="w-4 h-4 text-slate-400" />
                  {issueData.technician.phone}
                </a>
                <a href={`mailto:${issueData.technician.email}`} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 transition-colors text-sm text-slate-700">
                  <Mail className="w-4 h-4 text-slate-400" />
                  {issueData.technician.email}
                </a>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-400">{issueData.technician.jobsCompleted} jobs completed</p>
              </div>
            </div>

            {/* Issue Meta */}
            <div className="glass-card p-5">
              <h2 className="font-semibold text-slate-800 mb-3 text-sm">Issue Info</h2>
              <div className="space-y-2.5 text-sm">
                {[
                  { label: 'Reported', value: issueData.created },
                  { label: 'Last Updated', value: issueData.updated },
                  { label: 'Category', value: 'HVAC' },
                  { label: 'Location', value: 'Floor 3, Zone B' },
                ].map(item => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-slate-500">{item.label}</span>
                    <span className="font-medium text-slate-700">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
