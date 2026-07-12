'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Wrench, Search, Shield, AlertTriangle } from 'lucide-react';
import { MOCK_MAINTENANCE_SCHEDULE } from '@/lib/mock-data';
import { formatDate } from '@/lib/constants';

const TYPE_CONFIG = {
  Preventive: { color: 'bg-blue-500', light: 'bg-blue-50 text-blue-700 border border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800', icon: Wrench, dot: 'bg-blue-500' },
  Corrective: { color: 'bg-red-500', light: 'bg-red-50 text-red-700 border border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800', icon: AlertTriangle, dot: 'bg-red-500' },
  Inspection: { color: 'bg-amber-500', light: 'bg-amber-50 text-amber-700 border border-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800', icon: Search, dot: 'bg-amber-500' },
  Certification: { color: 'bg-emerald-500', light: 'bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800', icon: Shield, dot: 'bg-emerald-500' },
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function MaintenanceCalendar({ events = MOCK_MAINTENANCE_SCHEDULE }) {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(null);

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
    setSelectedDay(null);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
    setSelectedDay(null);
  };

  const getEventsForDay = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter((e) => e.scheduledDate === dateStr);
  };

  const selectedEvents = selectedDay ? getEventsForDay(selectedDay) : [];
  const isToday = (day) => day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            {MONTHS[currentMonth]} {currentYear}
          </h2>
          <div className="flex items-center gap-1">
            <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <ChevronLeft className="w-4 h-4 text-slate-500" />
            </button>
            <button
              onClick={() => { setCurrentMonth(today.getMonth()); setCurrentYear(today.getFullYear()); }}
              className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              Today
            </button>
            <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {Object.entries(TYPE_CONFIG).map(([type, cfg]) => (
            <div key={type} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-sm ${cfg.dot}`} />
              <span className="text-xs text-slate-500">{type}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-7 mb-2">
          {DAYS.map((d) => (
            <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="h-14 rounded-lg" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dayEvents = getEventsForDay(day);
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(isSelected ? null : day)}
                className={`h-14 rounded-xl p-1 flex flex-col items-start transition-all text-left w-full
                  ${isSelected ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}
                  ${isToday(day) ? 'border border-blue-300 dark:border-blue-700' : ''}
                `}
              >
                <span className={`text-xs font-semibold mb-0.5 w-5 h-5 flex items-center justify-center rounded-full leading-none
                  ${isToday(day) ? 'bg-blue-600 text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                  {day}
                </span>
                <div className="flex flex-wrap gap-0.5 w-full">
                  {dayEvents.slice(0, 3).map((evt, ei) => {
                    const cfg = TYPE_CONFIG[evt.type] || TYPE_CONFIG.Preventive;
                    return (
                      <span key={ei} className={`w-2 h-2 rounded-sm ${cfg.color} opacity-90`} title={evt.assetName} />
                    );
                  })}
                  {dayEvents.length > 3 && (
                    <span className="text-[9px] text-slate-400">+{dayEvents.length - 3}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {selectedDay && (
          <div className="mt-4 border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {MONTHS[currentMonth]} {selectedDay}, {currentYear}
              </p>
              <button onClick={() => setSelectedDay(null)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <X className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
            {selectedEvents.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-4">No maintenance events scheduled</p>
            ) : (
              <div className="space-y-2">
                {selectedEvents.map((evt) => {
                  const cfg = TYPE_CONFIG[evt.type] || TYPE_CONFIG.Preventive;
                  const EIcon = cfg.icon;
                  return (
                    <div key={evt.id} className={`flex items-start gap-3 p-3 rounded-xl ${cfg.light}`}>
                      <EIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold truncate">{evt.assetName}</p>
                        <p className="text-[10px] opacity-75 mt-0.5">{evt.type} · {evt.assignedTo} · {evt.estimatedHours}h</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
