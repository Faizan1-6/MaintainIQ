'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, AlertCircle, Wrench, Users, BarChart3,
  FileBarChart, ScrollText, Bell, Settings, ChevronDown, ChevronRight,
  HardHat, UserCog, UserRound, List, Tag, MapPin, QrCode, Upload,
  UserCheck, GitBranch, Calendar, ClipboardList, Zap, X, Menu,
  LogOut, User, Building2
} from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

const ICON_MAP = {
  LayoutDashboard, Package, AlertCircle, Wrench, Users, BarChart3,
  FileBarChart, ScrollText, Bell, Settings, HardHat, UserCog, UserRound,
  List, Tag, MapPin, QrCode, Upload, UserCheck, GitBranch, Calendar,
  ClipboardList, Building2
};

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
  {
    label: 'Assets', icon: 'Package',
    children: [
      { label: 'All Assets', href: '/admin/assets', icon: 'List' },
      { label: 'Categories', href: '/admin/assets/categories', icon: 'Tag' },
      { label: 'Locations', href: '/admin/assets/locations', icon: 'MapPin' },
      { label: 'QR Management', href: '/admin/assets/qr', icon: 'QrCode' },
    ],
  },
  {
    label: 'Issues', icon: 'AlertCircle',
    children: [
      { label: 'All Issues', href: '/admin/issues', icon: 'List' },
      { label: 'Assignments', href: '/admin/issues/assignments', icon: 'UserCheck' },
    ],
  },
  {
    label: 'Maintenance', icon: 'Wrench',
    children: [
      { label: 'Schedule', href: '/admin/maintenance', icon: 'Calendar' },
      { label: 'Work Orders', href: '/admin/maintenance/orders', icon: 'ClipboardList' },
    ],
  },
  {
    label: 'People', icon: 'Users',
    children: [
      { label: 'Technicians', href: '/admin/technicians', icon: 'HardHat' },
      { label: 'Supervisors', href: '/admin/supervisors', icon: 'UserCog' },
    ],
  },
  { label: 'Analytics', href: '/admin/analytics', icon: 'BarChart3' },
  { label: 'Reports', href: '/admin/reports', icon: 'FileBarChart' },
  { label: 'Audit Logs', href: '/admin/audit', icon: 'ScrollText' },
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
];

function NavItem({ item, depth = 0 }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(
    item.children?.some(c => pathname?.startsWith(c.href)) ?? false
  );
  const Icon = ICON_MAP[item.icon];
  const isActive = item.href && pathname === item.href;
  const isChildActive = item.children?.some(c => pathname?.startsWith(c.href));

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setExpanded(!expanded)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
            isChildActive
              ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          {Icon && <Icon className="w-4 h-4 shrink-0" />}
          <span className="flex-1 text-left">{item.label}</span>
          {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>
        {expanded && (
          <div className="mt-1 ml-3 pl-4 border-l border-slate-200 dark:border-slate-700 space-y-0.5">
            {item.children.map(child => (
              <NavItem key={child.href} item={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
        isActive
          ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50'
          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
      }`}
    >
      {Icon && <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`} />}
      <span>{item.label}</span>
    </Link>
  );
}

export default function DashboardSidebar({ role = 'admin', mobileOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-[260px] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center shadow-brand">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold text-slate-900 dark:text-white">{APP_NAME}</span>
          </Link>
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Role badge */}
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">
              AU
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Admin User</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{role}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto scrollbar-thin">
          {NAV_ITEMS.map(item => (
            <NavItem key={item.label} item={item} />
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-3 border-t border-slate-200 dark:border-slate-800 space-y-0.5">
          <Link href="/admin/notifications" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
            <span className="ml-auto bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">3</span>
          </Link>
          <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
