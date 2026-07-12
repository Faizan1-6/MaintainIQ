'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ISSUES, MOCK_TECHNICIANS, PRIORITY_CONFIG, STATUS_CONFIG } from '@/lib/mock-data';
import { formatDateTime } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertCircle, UserCheck, Clock, Star, ChevronRight,
  User, CheckCircle2, AlertTriangle, ArrowRight, History,
  Briefcase, Wifi,
} from 'lucide-react';

const ASSIGNMENT_HISTORY = [
  { id: 1, issueId: 'ISS-005', issueName: 'Conveyor belt misalignment', assignedTo: 'James Lee', assignedBy: 'Sarah Mitchell', assignedAt: '2025-01-07T09:30:00Z' },
  { id: 2, issueId: 'ISS-003', issueName: 'Forklift battery charging failure', assignedTo: 'Lisa Wang', assignedBy: 'Admin User', assignedAt: '2025-01-05T09:00:00Z' },
  { id: 3, issueId: 'ISS-006', issueName: 'Server rack temperature alarm', assignedTo: 'Tom Brady', assignedBy: 'Admin User', assignedAt: '2025-01-04T22:30:00Z' },
];

export default function AssignmentsPage() {
  const [issues, setIssues] = useState(MOCK_ISSUES);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [assignHistory, setAssignHistory] = useState(ASSIGNMENT_HISTORY);

  const unassigned = issues.filter(i => !i.assignedTo && i.status !== 'resolved');
  const assigned = issues.filter(i => i.assignedTo && i.status !== 'resolved');

  function openAssign(issue) {
    setSelectedIssue(issue);
    setShowModal(true);
  }

  function handleAssign(techName) {
    setIssues(prev => prev.map(i =>
      i.id === selectedIssue.id ? { ...i, assignedTo: techName, status: 'in_progress' } : i
    ));
    setAssignHistory(prev => [{
      id: prev.length + 1,
      issueId: selectedIssue.id,
      issueName: selectedIssue.title,
      assignedTo: techName,
      assignedBy: 'Admin User',
      assignedAt: new Date().toISOString(),
    }, ...prev]);
    setShowModal(false);
    setSelectedIssue(null);
  }

  function handleUnassign(issue) {
    setIssues(prev => prev.map(i =>
      i.id === issue.id ? { ...i, assignedTo: null, status: 'open' } : i
    ));
  }

  const getTechLoad = (techName) =>
    issues.filter(i => i.assignedTo === techName && i.status !== 'resolved').length;

  return (
    <DashboardLayout title="Issue Assignments" role="admin">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Issue Assignments</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            {unassigned.length} unassigned · {assigned.length} assigned
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700 rounded-lg px-3 py-1.5">
          <ArrowRight className="w-3.5 h-3.5" />
          Click an issue to assign it to a technician
        </div>
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Unassigned Column */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">
              Unassigned
            </h3>
            <span className="ml-1 text-xs bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full">{unassigned.length}</span>
          </div>
          <div className="space-y-3 min-h-[200px] p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700">
            {unassigned.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-slate-400">
                <CheckCircle2 className="w-8 h-8 mb-2 opacity-40" />
                <p className="text-sm">All issues are assigned!</p>
              </div>
            ) : unassigned.map(issue => {
              const prioConf = PRIORITY_CONFIG[issue.priority] || PRIORITY_CONFIG.medium;
              return (
                <div
                  key={issue.id}
                  className="bg-white dark:bg-slate-800 rounded-xl p-3 shadow-sm border border-slate-200 dark:border-slate-700 cursor-pointer hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 transition-all group"
                  onClick={() => openAssign(issue)}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-sm font-medium text-slate-800 dark:text-white leading-tight">{issue.title}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold flex-shrink-0 ${prioConf.bg} ${prioConf.color}`}>
                      {issue.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span>{issue.id}</span>
                    <span>·</span>
                    <span>{issue.category}</span>
                    <span>·</span>
                    <span>{issue.department}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      <Clock className="w-3 h-3 inline mr-0.5" />
                      {formatDateTime(issue.createdAt).split(',')[0]}
                    </span>
                    <span className="text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                      Click to assign →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Assigned Column */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Assigned</h3>
            <span className="ml-1 text-xs bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full">{assigned.length}</span>
          </div>
          <div className="space-y-3 min-h-[200px] p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700">
            {assigned.map(issue => {
              const prioConf = PRIORITY_CONFIG[issue.priority] || PRIORITY_CONFIG.medium;
              const tech = MOCK_TECHNICIANS.find(t => t.name === issue.assignedTo);
              return (
                <div
                  key={issue.id}
                  className="bg-white dark:bg-slate-800 rounded-xl p-3 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-sm font-medium text-slate-800 dark:text-white leading-tight">{issue.title}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold flex-shrink-0 ${prioConf.bg} ${prioConf.color}`}>
                      {issue.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs flex items-center justify-center font-semibold">
                      {issue.assignedTo?.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{issue.assignedTo}</span>
                    {tech && (
                      <span className="text-xs text-slate-400">· {tech.specialization}</span>
                    )}
                    <button
                      className="ml-auto text-xs text-slate-400 hover:text-red-500 transition-colors"
                      onClick={() => handleUnassign(issue)}
                    >
                      Unassign
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Assignment History */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <History className="w-4 h-4 text-slate-500" />
          <h3 className="font-semibold text-slate-800 dark:text-white text-sm">Assignment History</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
          {assignHistory.map(entry => (
            <div key={entry.id} className="flex items-center gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs flex items-center justify-center font-semibold flex-shrink-0">
                {entry.assignedTo.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  <span className="font-semibold">{entry.assignedTo}</span> was assigned to{' '}
                  <span className="font-medium text-slate-800 dark:text-white">{entry.issueName}</span>
                </p>
                <p className="text-xs text-slate-400 mt-0.5">by {entry.assignedBy}</p>
              </div>
              <div className="text-right text-xs text-slate-400 flex-shrink-0">
                {formatDateTime(entry.assignedAt).split(',')[0]}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assign Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-600" /> Assign Issue
            </DialogTitle>
          </DialogHeader>
          {selectedIssue && (
            <div className="py-2">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg mb-4">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">{selectedIssue.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${PRIORITY_CONFIG[selectedIssue.priority]?.bg} ${PRIORITY_CONFIG[selectedIssue.priority]?.color}`}>
                    {selectedIssue.priority}
                  </span>
                  <span className="text-xs text-slate-400">{selectedIssue.department}</span>
                </div>
              </div>

              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Select Technician</h4>
              <div className="space-y-2">
                {MOCK_TECHNICIANS.map(tech => {
                  const load = getTechLoad(tech.name);
                  const avail = tech.availability;
                  return (
                    <button
                      key={tech.id}
                      onClick={() => handleAssign(tech.name)}
                      disabled={avail === 'off'}
                      className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white text-sm flex items-center justify-center font-semibold flex-shrink-0">
                          {tech.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-800 dark:text-white">{tech.name}</span>
                            <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                              avail === 'available' ? 'bg-emerald-100 text-emerald-700' :
                              avail === 'busy' ? 'bg-amber-100 text-amber-700' :
                              'bg-slate-100 text-slate-500'
                            }`}>
                              {avail === 'available' ? '● Available' : avail === 'busy' ? '● Busy' : '○ Off'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">{tech.specialization}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{load}</p>
                          <p className="text-xs text-slate-400">active jobs</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
