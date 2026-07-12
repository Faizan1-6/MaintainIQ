'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import { MOCK_MAINTENANCE_SCHEDULE, MOCK_ASSETS } from '@/lib/mock-data';
import { formatDate } from '@/lib/constants';
import {
  Calendar, ChevronLeft, ChevronRight, Clock, Wrench,
  Package, AlertCircle, CheckCircle2, MapPin, Tag, Activity
} from 'lucide-react';

const schedule = [
  {
    id: 'MS-001', asset: 'HVAC Unit B-12', type: 'Preventive', date: '2024-03-18', time: '09:00',
    estimated: 2.5, status: 'upcoming', location: 'Floor 3, Zone B',
    parts: ['HVAC Filter (16x20)', 'Coil Cleaner'], description: 'Quarterly filter replacement and coil cleaning'
  },
  {
    id: 'MS-002', asset: 'Elevator #3', type: 'Inspection', date: '2024-03-19', time: '14:00',
    estimated: 1.5, status: 'upcoming', location: 'Main Building',
    parts: ['Lubricant Oil'], description: 'Monthly safety inspection and lubrication'
  },
  {
    id: 'MS-003', asset: 'Generator G-01', type: 'Oil Change', date: '2024-03-20', time: '10:00',
    estimated: 1.0, status: 'upcoming', location: 'Basement',
    parts: ['Oil SAE 30 (4 qts)', 'Oil Filter'], description: 'Routine oil and filter change'
  },
  {
    id: 'MS-004', asset: 'Fire Suppression A', type: 'Testing', date: '2024-03-21', time: '08:00',
    estimated: 3.0, status: 'upcoming', location: 'Server Room',
    parts: ['Test Kit FS-100'], description: 'Annual suppression system test and sensor calibration'
  },
  {
    id: 'MS-005', asset: 'Water Pump P-04', type: 'Inspection', date: '2024-03-22', time: '11:00',
    estimated: 1.0, status: 'upcoming', location: 'Utility Room',
    parts: [], description: 'Weekly pump flow rate check'
  },
  {
    id: 'MS-006', asset: 'Air Compressor AC-2', type: 'Preventive', date: '2024-03-18', time: '13:00',
    estimated: 2.0, status: 'upcoming', location: 'Workshop',
    parts: ['Air Filter', 'Drive Belt'], description: 'Belt inspection and air filter replacement'
  },
  {
    id: 'MS-007', asset: 'Boiler B-01', type: 'Inspection', date: '2024-03-19', time: '09:00',
    estimated: 2.0, status: 'upcoming', location: 'Plant Room',
    parts: ['Pressure Relief Valve'], description: 'Monthly boiler pressure and safety valve check'
  },
];

const typeColors = {
  Preventive: 'bg-blue-100 text-blue-700',
  Inspection: 'bg-violet-100 text-violet-700',
  'Oil Change': 'bg-amber-100 text-amber-700',
  Testing: 'bg-emerald-100 text-emerald-700',
  Repair: 'bg-red-100 text-red-700',
};

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const weekDates = [18, 19, 20, 21, 22, 23, 24];
const month = 'March 2024';

function getEventsForDay(day) {
  return schedule.filter(s => parseInt(s.date.split('-')[2]) === day);
}

export default function MaintenancePage() {
  const [selectedDay, setSelectedDay] = useState(18);
  const [expandedId, setExpandedId] = useState(null);

  const dayEvents = getEventsForDay(selectedDay);

  return (
    <DashboardLayout title="Scheduled Maintenance" role="technician">
      <div className="space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Maintenance Schedule</h1>
            <p className="text-sm text-slate-500">Upcoming and recurring maintenance tasks</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 glass-card px-4 py-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span className="font-medium">{schedule.length}</span> tasks scheduled
          </div>
        </div>

        {/* Weekly Calendar Grid */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <button className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <ChevronLeft className="w-4 h-4 text-slate-500" />
            </button>
            <h2 className="font-semibold text-slate-800">{month} — Weekly View</h2>
            <button className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          {/* Days row */}
          <div className="grid grid-cols-7 gap-2 mb-3">
            {weekDays.map((day, i) => {
              const date = weekDates[i];
              const events = getEventsForDay(date);
              const isSelected = selectedDay === date;
              const isToday = date === 15;
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(date)}
                  className={`rounded-xl p-3 text-center transition-all ${
                    isSelected
                      ? 'gradient-brand text-white shadow-lg shadow-blue-200'
                      : isToday
                      ? 'bg-blue-50 border-2 border-blue-300 text-blue-700'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-100'
                  }`}
                >
                  <p className={`text-xs font-medium ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>{day}</p>
                  <p className="text-lg font-bold mt-0.5">{date}</p>
                  {events.length > 0 && (
                    <div className="flex justify-center gap-0.5 mt-1.5">
                      {events.slice(0, 3).map((_, j) => (
                        <div key={j} className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-blue-400'}`} />
                      ))}
                    </div>
                  )}
                  {events.length === 0 && <div className="mt-1.5 h-1.5" />}
                </button>
              );
            })}
          </div>

          {/* Time blocks for selected day */}
          <div className="mt-4 border-t border-slate-100 pt-4">
            <h3 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-500" />
              March {selectedDay} — {dayEvents.length} tasks
            </h3>
            {dayEvents.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-slate-200" />
                No maintenance scheduled for this day
              </div>
            ) : (
              <div className="space-y-2">
                {dayEvents.map(event => (
                  <div key={event.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                    expandedId === event.id ? 'border-blue-200 bg-blue-50/40' : 'border-slate-100 hover:border-slate-200'
                  }`}>
                    <div className="shrink-0 text-center w-12">
                      <p className="text-xs font-bold text-slate-700">{event.time}</p>
                      <p className="text-xs text-slate-400">{event.estimated}h</p>
                    </div>
                    <div className="w-0.5 h-8 bg-blue-300 rounded-full shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-slate-800">{event.asset}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[event.type]}`}>{event.type}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />{event.location}
                      </p>
                    </div>
                    <button onClick={() => setExpandedId(expandedId === event.id ? null : event.id)} className="text-xs text-blue-600 hover:underline">
                      {expandedId === event.id ? 'Less' : 'Details'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Maintenance List */}
        <div className="glass-card p-5">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-blue-600" />
            All Upcoming Maintenance
          </h2>
          <div className="space-y-3">
            {schedule.map((item) => (
              <div key={item.id} className="border border-slate-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                  className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Wrench className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium text-slate-800">{item.asset}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[item.type]}`}>{item.type}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{item.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.time} · {item.estimated}h est.</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.location}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${expandedId === item.id ? 'rotate-90' : ''}`} />
                </button>

                {expandedId === item.id && (
                  <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-1">Description</p>
                      <p className="text-sm text-slate-700">{item.description}</p>
                    </div>
                    {item.parts.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1">
                          <Package className="w-3 h-3" /> Required Parts
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.parts.map((part, i) => (
                            <span key={i} className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-slate-700">
                              {part}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <button className="text-xs px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                        Start Early
                      </button>
                      <button className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
                        Reschedule
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
