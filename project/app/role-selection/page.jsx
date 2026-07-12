'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Zap, Check, Loader2,
  ShieldCheck, ClipboardList, Wrench, BarChart2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { APP_NAME } from '@/lib/constants';

const roles = [
  {
    id: 'administrator',
    icon: ShieldCheck,
    name: 'Administrator',
    description: 'Full platform control and configuration',
    color: 'blue',
    capabilities: [
      'Manage users and permissions',
      'Configure system settings',
      'Access all reports & analytics',
      'Billing and subscription management',
    ],
  },
  {
    id: 'supervisor',
    icon: ClipboardList,
    name: 'Supervisor',
    description: 'Oversee teams, tasks and asset health',
    color: 'violet',
    capabilities: [
      'Assign and manage work orders',
      'View team performance metrics',
      'Approve maintenance requests',
      'Schedule preventive maintenance',
    ],
  },
  {
    id: 'technician',
    icon: Wrench,
    name: 'Technician',
    description: 'Execute maintenance and log work',
    color: 'amber',
    capabilities: [
      'View and update work orders',
      'Log asset inspections',
      'Report issues and faults',
      'Access asset history & manuals',
    ],
  },
  {
    id: 'reporter',
    icon: BarChart2,
    name: 'Reporter',
    description: 'Read-only access to data & reports',
    color: 'emerald',
    capabilities: [
      'View dashboards and reports',
      'Export asset data (CSV/PDF)',
      'Monitor KPIs and SLAs',
      'Read-only asset profiles',
    ],
  },
];

const colorMap = {
  blue:    { border: 'border-blue-500',   bg: 'bg-blue-50',   icon: 'bg-blue-100 text-blue-600',   check: 'bg-blue-500',  badge: 'text-blue-700'   },
  violet:  { border: 'border-violet-500', bg: 'bg-violet-50', icon: 'bg-violet-100 text-violet-600',check: 'bg-violet-500',badge: 'text-violet-700' },
  amber:   { border: 'border-amber-500',  bg: 'bg-amber-50',  icon: 'bg-amber-100 text-amber-600',  check: 'bg-amber-500', badge: 'text-amber-700'  },
  emerald: { border: 'border-emerald-500',bg: 'bg-emerald-50',icon: 'bg-emerald-100 text-emerald-600',check:'bg-emerald-500',badge:'text-emerald-700'},
};

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleContinue = () => {
    if (!selectedRole) return;
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-slate-50 flex items-center justify-center p-4">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-10 h-10 gradient-brand rounded-xl flex items-center justify-center shadow-brand">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">{APP_NAME}</span>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Choose your role</h1>
          <p className="mt-2 text-slate-500 text-sm">
            Select the role that best describes your responsibilities. You can change this later.
          </p>
        </div>

        {/* Role cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {roles.map((role) => {
            const c = colorMap[role.color];
            const isSelected = selectedRole === role.id;
            const Icon = role.icon;

            return (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`relative text-left rounded-2xl border-2 p-5 transition-all duration-200 cursor-pointer group
                  ${isSelected
                    ? `${c.border} ${c.bg} shadow-md`
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                  }`}
              >
                {/* Check badge */}
                {isSelected && (
                  <div className={`absolute top-3 right-3 w-6 h-6 ${c.check} rounded-full flex items-center justify-center`}>
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isSelected ? c.icon : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-base">{role.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{role.description}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5">
                  {role.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                        isSelected ? c.icon : 'bg-slate-100 text-slate-400'
                      }`}>
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className={`text-xs leading-snug transition-colors ${
                        isSelected ? c.badge : 'text-slate-500'
                      }`}>
                        {cap}
                      </span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-3">
          <Button
            onClick={handleContinue}
            disabled={!selectedRole || loading}
            className={`w-full max-w-sm h-11 font-semibold text-white border-0 transition-all duration-200 ${
              selectedRole
                ? 'gradient-brand shadow-brand hover:opacity-90'
                : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving…
              </>
            ) : selectedRole ? (
              `Continue as ${roles.find((r) => r.id === selectedRole)?.name}`
            ) : (
              'Select a role to continue'
            )}
          </Button>

          <Link href="/login" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
