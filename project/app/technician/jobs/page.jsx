'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_ASSETS, MOCK_ISSUES, PRIORITY_CONFIG, STATUS_CONFIG } from '@/lib/mock-data';
import { formatDate, timeAgo } from '@/lib/constants';
import {
  Wrench, Filter, Search, ChevronRight, MapPin, Clock,
  AlertCircle, CheckCircle2, Circle, MoreVertical, Eye
} from 'lucide-react';

const allJobs = [
  { id: 'WO-2401', title: 'HVAC Cooling Failure Repair', asset: 'HVAC Unit B-12', location: 'Floor 3, Zone B', priority: 'critical', status: 'in_progress', due: '2024-03-15', progress: 45, category: 'Repair' },
  { id: 'WO-2402', title: 'Elevator #3 Routine Inspection', asset: 'Elevator #3', location: 'Main Building', priority: 'medium', status: 'pending', due: '2024-03-15', progress: 0, category: 'Inspection' },
  { id: 'WO-2403', title: 'Generator Oil Level Check', asset: 'Generator G-01', location: 'Basement', priority: 'low', status: 'pending', due: '2024-03-15', progress: 0, category: 'Preventive' },
  { id: 'WO-2404', title: 'Fire Suppression Sensor Malfunction', asset: 'Fire Suppression A', location: 'Server Room', priority: 'high', status: 'pending', due: '2024-03-15', progress: 0, category: 'Repair' },
  { id: 'WO-2395', title: 'Pump Station Leak Investigation', asset: 'Water Pump P-04', location: 'Utility Room', priority: 'high', status: 'completed', due: '2024-03-12', progress: 100, category: 'Repair' },
  { id: 'WO-2388', title: 'UPS Battery Replacement', asset: 'UPS System U-01', location: 'Server Room', priority: 'medium', status: 'completed', due: '2024-03-10', progress: 100, category: 'Replacement' },
  { id: 'WO-2381', title: 'Compressor Bearing Inspection', asset: 'Air Compressor AC-2', location: 'Workshop', priority: 'low', status: 'completed', due: '2024-03-08', progress: 100, category: 'Inspection' },
  { id: 'WO-2377', title: 'Emergency Lighting Test', asset: 'Emergency Lights EL-1', location: 'All Floors', priority: 'medium', status: 'overdue', due: '2024-03-11', progress: 20, category: 'Testing' },
  { id: 'WO-2370', title: 'Boiler Pressure Relief Valve Check', asset: 'Boiler B-01', location: 'Plant Room', priority: 'critical', status: 'overdue', due: '2024-03-09', progress: 10, category: 'Inspection' },
];

const priorityClasses = {
  critical: 'priority-critical',
  high: 'priority-high',
  medium: 'priority-medium',
  low: 'priority-low',
};

const statusClasses = {
  in_progress: 'status-active',
  pending: 'status-pending',
  completed: 'status-resolved',
  overdue: 'status-critical',
};

const statusIcons = {
  in_progress: <Circle className="w-3.5 h-3.5 fill-current" />,
  pending: <Clock className="w-3.5 h-3.5" />,
  completed: <CheckCircle2 className="w-3.5 h-3.5" />,
  overdue: <AlertCircle className="w-3.5 h-3.5" />,
};

const tabs = ['All', 'Active', 'Completed', 'Overdue'];

export default function JobsPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const filtered = allJobs.filter((job) => {
    const matchTab =
      activeTab === 'All' ||
      (activeTab === 'Active' && job.status === 'in_progress') ||
      (activeTab === 'Completed' && job.status === 'completed') ||
      (activeTab === 'Overdue' && job.status === 'overdue') ||
      (activeTab === 'Pending' && job.status === 'pending');
    const matchSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.asset.toLowerCase().includes(search.toLowerCase()) ||
      job.id.toLowerCase().includes(search.toLowerCase());
    const matchPriority = priorityFilter === 'all' || job.priority === priorityFilter;
    return matchTab && matchSearch && matchPriority;
  });

  const counts = {
    All: allJobs.length,
    Active: allJobs.filter(j => j.status === 'in_progress').length,
    Completed: allJobs.filter(j => j.status === 'completed').length,
    Overdue: allJobs.filter(j => j.status === 'overdue').length,
  };

  return (
    <DashboardLayout title="My Jobs" role="technician">
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Work Orders</h1>
            <p className="text-sm text-slate-500">Manage and track all your assigned jobs</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">{filtered.length} jobs</span>
          </div>
        </div>

        {/* Filters */}
        <div className="glass-card p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search jobs, assets, IDs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all ${
                activeTab === tab
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab}
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                activeTab === tab ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'
              }`}>
                {counts[tab] ?? filtered.length}
              </span>
            </button>
          ))}
        </div>

        {/* Job Cards */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <CheckCircle2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">No jobs found</p>
              <p className="text-slate-400 text-sm mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            filtered.map((job) => (
              <div key={job.id} className="glass-card p-4 card-hover">
                <div className="flex items-start gap-4">
                  {/* Asset Photo Placeholder */}
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-200 flex items-center justify-center">
                    <Wrench className="w-6 h-6 text-slate-400" />
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-xs font-mono text-slate-400">{job.id}</span>
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{job.category}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityClasses[job.priority]}`}>
                            {job.priority}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${statusClasses[job.status]}`}>
                            {statusIcons[job.status]}
                            {job.status.replace('_', ' ')}
                          </span>
                        </div>
                        <h3 className="font-semibold text-slate-800">{job.title}</h3>
                        <p className="text-sm text-slate-500 mt-0.5">{job.asset}</p>
                      </div>
                      <a
                        href={`/technician/jobs/${job.id}`}
                        className="shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Details
                      </a>
                    </div>

                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />{job.location}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />Due {job.due}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    {job.status !== 'pending' && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-slate-500">Progress</span>
                          <span className="text-xs font-medium text-slate-700">{job.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              job.status === 'completed'
                                ? 'bg-emerald-500'
                                : job.status === 'overdue'
                                ? 'bg-red-500'
                                : 'bg-blue-500'
                            }`}
                            style={{ width: `${job.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
