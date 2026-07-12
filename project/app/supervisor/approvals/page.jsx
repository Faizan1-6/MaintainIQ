'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { formatDate } from '@/lib/constants';
import {
  ThumbsUp, ThumbsDown, RefreshCw, CheckCircle2, XCircle, Clock,
  AlertCircle, User, Wrench, DollarSign, ChevronRight, MessageSquare,
  X, Check, AlertTriangle
} from 'lucide-react';

const allApprovals = [
  {
    id: 'APP-0021', issue: 'Boiler pressure valve replacement', issueId: 'ISS-0029',
    reporter: 'Sarah Chen', reporterAvatar: 'SC',
    technician: 'Mike Rodriguez', techAvatar: 'MR',
    solution: 'Replaced the pressure relief valve (PRV) with a new Watts 3/4" unit rated at 150 PSI. Recalibrated system pressure to 80 PSI. Tested over 30 minutes — no leaks detected.',
    resolutionType: 'Replaced Component', cost: 285, hours: 2.5, priority: 'high',
    submitted: '2024-03-14 14:30', status: 'pending',
  },
  {
    id: 'APP-0020', issue: 'Elevator emergency sensor bypass', issueId: 'ISS-0026',
    reporter: 'James Park', reporterAvatar: 'JP',
    technician: 'Lisa Chen', techAvatar: 'LC',
    solution: 'Rewired the faulty emergency stop sensor module (Schindler Part #89234). Tested all 6 emergency stops on every floor. Safety certification re-issued.',
    resolutionType: 'Replaced Component', cost: 520, hours: 4.0, priority: 'critical',
    submitted: '2024-03-14 12:15', status: 'pending',
  },
  {
    id: 'APP-0019', issue: 'AC compressor noise level too high', issueId: 'ISS-0024',
    reporter: 'Aisha Williams', reporterAvatar: 'AW',
    technician: 'Omar Hassan', techAvatar: 'OH',
    solution: 'Identified loose mounting bolts on the compressor unit. Tightened all bolts and installed rubber vibration dampeners. Noise reduced from 72dB to 58dB.',
    resolutionType: 'Repaired', cost: 65, hours: 1.0, priority: 'medium',
    submitted: '2024-03-13 16:45', status: 'pending',
  },
];

const history = [
  {
    id: 'APP-0018', issue: 'Fire panel false alarm — Zone 4', issueId: 'ISS-0022',
    technician: 'Priya Patel', techAvatar: 'PP',
    resolutionType: 'Repaired', cost: 120, hours: 1.5,
    submitted: '2024-03-12', status: 'approved', decidedBy: 'You', decidedAt: '2024-03-12',
  },
  {
    id: 'APP-0017', issue: 'Plumbing leak — Bathroom 2F', issueId: 'ISS-0021',
    technician: 'Omar Hassan', techAvatar: 'OH',
    resolutionType: 'Repaired', cost: 340, hours: 3.0,
    submitted: '2024-03-11', status: 'rejected', decidedBy: 'You', decidedAt: '2024-03-11',
    rejectionReason: 'Cost estimate too high — requested competitive quote',
  },
  {
    id: 'APP-0016', issue: 'Server room UPS battery swap', issueId: 'ISS-0019',
    technician: 'James Wu', techAvatar: 'JW',
    resolutionType: 'Replaced Component', cost: 890, hours: 3.5,
    submitted: '2024-03-10', status: 'approved', decidedBy: 'You', decidedAt: '2024-03-10',
  },
];

const priorityClasses = {
  critical: 'priority-critical',
  high: 'priority-high',
  medium: 'priority-medium',
  low: 'priority-low',
};

const tabs = ['Pending', 'Approved', 'Rejected'];

export default function ApprovalsPage() {
  const [activeTab, setActiveTab] = useState('Pending');
  const [decisions, setDecisions] = useState({});
  const [confirmModal, setConfirmModal] = useState(null); // { id, action }
  const [changesModal, setChangesModal] = useState(null);
  const [changesNote, setChangesNote] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  const handleAction = (id, action) => {
    if (action === 'request_changes') {
      setChangesModal(id);
    } else {
      setConfirmModal({ id, action });
    }
  };

  const confirmAction = () => {
    if (!confirmModal) return;
    setDecisions(prev => ({ ...prev, [confirmModal.id]: confirmModal.action }));
    setConfirmModal(null);
    setRejectionReason('');
  };

  const confirmChanges = () => {
    if (!changesModal) return;
    setDecisions(prev => ({ ...prev, [changesModal]: 'changes_requested' }));
    setChangesModal(null);
    setChangesNote('');
  };

  const pending = allApprovals.filter(a => !decisions[a.id]);
  const approved = [...allApprovals.filter(a => decisions[a.id] === 'approved'), ...history.filter(h => h.status === 'approved')];
  const rejected = [...allApprovals.filter(a => decisions[a.id] === 'rejected' || decisions[a.id] === 'changes_requested'), ...history.filter(h => h.status === 'rejected')];

  const displayItems = activeTab === 'Pending' ? pending : activeTab === 'Approved' ? approved : rejected;

  const tabCounts = { Pending: pending.length, Approved: approved.length, Rejected: rejected.length };

  return (
    <DashboardLayout title="Approval Queue" role="supervisor">
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Approval Queue</h1>
            <p className="text-sm text-slate-500">Review and approve technician resolutions</p>
          </div>
          <div className="glass-card px-4 py-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-medium text-slate-700">{pending.length} pending</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                activeTab === tab ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'
              }`}>{tabCounts[tab]}</span>
            </button>
          ))}
        </div>

        {/* List */}
        {displayItems.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <CheckCircle2 className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">
              {activeTab === 'Pending' ? 'No pending approvals' :
               activeTab === 'Approved' ? 'No approved items yet' : 'No rejected items'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {displayItems.map(item => {
              const decision = decisions[item.id];
              const isPending = activeTab === 'Pending';
              return (
                <div key={item.id} className={`glass-card p-5 border-l-4 transition-all ${
                  decision === 'approved' || item.status === 'approved' ? 'border-l-emerald-400' :
                  decision === 'rejected' || item.status === 'rejected' ? 'border-l-red-400' :
                  decision === 'changes_requested' ? 'border-l-amber-400' :
                  item.priority === 'critical' ? 'border-l-red-400' :
                  item.priority === 'high' ? 'border-l-orange-400' : 'border-l-blue-400'
                }`}>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-xs font-mono text-slate-400">{item.id}</span>
                        <span className="text-xs font-mono text-slate-400">→ {item.issueId}</span>
                        {item.priority && (
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityClasses[item.priority]}`}>
                            {item.priority}
                          </span>
                        )}
                        {/* Decision badge */}
                        {(decision || item.status !== 'pending') && (
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            decision === 'approved' || item.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                            decision === 'rejected' || item.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {decision === 'approved' || item.status === 'approved' ? '✓ Approved' :
                             decision === 'rejected' || item.status === 'rejected' ? '✗ Rejected' :
                             '↺ Changes Requested'}
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-slate-800">{item.issue}</h3>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-lg font-bold text-slate-800">${item.cost}</p>
                      <p className="text-xs text-slate-400">{item.hours}h labor</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    {/* Reporter */}
                    {item.reporter && (
                      <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
                        <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                          {item.reporterAvatar}
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">Reported by</p>
                          <p className="text-sm font-medium text-slate-800">{item.reporter}</p>
                        </div>
                      </div>
                    )}
                    {/* Technician */}
                    <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
                      <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center text-xs font-bold text-white">
                        {item.techAvatar}
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Resolved by</p>
                        <p className="text-sm font-medium text-slate-800">{item.technician}</p>
                      </div>
                    </div>
                  </div>

                  {/* Solution */}
                  <div className="mb-4 p-3.5 rounded-xl bg-blue-50/40 border border-blue-100">
                    <p className="text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1">
                      <Wrench className="w-3.5 h-3.5" /> Resolution Summary
                      {item.resolutionType && (
                        <span className="ml-1 bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded text-xs">{item.resolutionType}</span>
                      )}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">{item.solution}</p>
                  </div>

                  {/* Rejection Reason (history) */}
                  {item.rejectionReason && (
                    <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-100">
                      <p className="text-xs font-medium text-red-600 mb-1">Rejection Reason</p>
                      <p className="text-sm text-red-700">{item.rejectionReason}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.submitted || item.decidedAt}
                      </span>
                      {item.decidedBy && (
                        <span>Decided by: <strong className="text-slate-600">{item.decidedBy}</strong></span>
                      )}
                    </div>

                    {isPending && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleAction(item.id, 'request_changes')}
                          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" /> Request Changes
                        </button>
                        <button
                          onClick={() => handleAction(item.id, 'rejected')}
                          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        >
                          <ThumbsDown className="w-3.5 h-3.5" /> Reject
                        </button>
                        <button
                          onClick={() => handleAction(item.id, 'approved')}
                          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" /> Approve
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      {confirmModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
              confirmModal.action === 'approved' ? 'bg-emerald-100' : 'bg-red-100'
            }`}>
              {confirmModal.action === 'approved'
                ? <ThumbsUp className="w-6 h-6 text-emerald-600" />
                : <ThumbsDown className="w-6 h-6 text-red-600" />}
            </div>
            <h3 className="font-bold text-slate-800 text-lg text-center mb-1">
              {confirmModal.action === 'approved' ? 'Approve Resolution?' : 'Reject Resolution?'}
            </h3>
            <p className="text-sm text-slate-500 text-center mb-4">
              {confirmModal.action === 'approved'
                ? 'This will close the issue and notify the technician and reporter.'
                : 'This will flag the resolution as rejected and notify the technician.'}
            </p>
            {confirmModal.action === 'rejected' && (
              <textarea
                value={rejectionReason}
                onChange={e => setRejectionReason(e.target.value)}
                placeholder="Reason for rejection (optional)…"
                rows={3}
                className="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-400 resize-none mb-4"
              />
            )}
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmModal(null)}
                className="flex-1 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmAction}
                className={`flex-1 py-2.5 rounded-xl text-sm text-white font-medium transition-colors ${
                  confirmModal.action === 'approved' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {confirmModal.action === 'approved' ? 'Approve' : 'Reject'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Changes Modal */}
      {changesModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="font-bold text-slate-800 text-lg text-center mb-1">Request Changes</h3>
            <p className="text-sm text-slate-500 text-center mb-4">Describe what needs to be changed before approval</p>
            <textarea
              value={changesNote}
              onChange={e => setChangesNote(e.target.value)}
              placeholder="What changes are required?…"
              rows={4}
              className="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none mb-4"
            />
            <div className="flex gap-2">
              <button onClick={() => setChangesModal(null)} className="flex-1 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button onClick={confirmChanges} className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-600 rounded-xl text-sm text-white font-medium transition-colors">
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

    </DashboardLayout>
  );
}
