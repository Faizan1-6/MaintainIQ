import Link from 'next/link';
import {
  Package, QrCode, AlertCircle, Wrench, BarChart3, Shield,
  CheckCircle, ArrowRight, Zap, ChevronRight, Search, Database,
  TrendingUp, Bell, Clock, FileText, Tag, Layers, Activity,
  Users, Filter, Download, RefreshCw, Lock, Globe
} from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { APP_NAME } from '@/lib/constants';

const FEATURES = [
  {
    id: 'asset-registry',
    icon: Package,
    title: 'Asset Registry',
    tagline: 'The single source of truth for every asset you own',
    description:
      'Maintain a rich, centralized database of every physical asset across your facility. Attach documents, photos, manuals, warranties, and full lifecycle history. Instantly know what you own, where it is, and what condition it\'s in.',
    color: 'from-blue-500 to-cyan-500',
    iconBg: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
    accent: 'bg-blue-600',
    bullets: [
      'Custom fields and flexible categorization',
      'Bulk import via CSV or API',
      'Document and photo attachments',
      'Complete audit trail and change history',
      'Parent-child asset relationships',
    ],
    mockup: 'asset-registry',
  },
  {
    id: 'qr-management',
    icon: QrCode,
    title: 'QR Management',
    tagline: 'Instant asset identification with a quick scan',
    description:
      'Generate print-ready QR code labels for any asset in seconds. Field technicians scan to instantly pull up asset details, log inspections, report issues, or update statuses — no manual lookup required.',
    color: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-emerald-50 dark:bg-emerald-900/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    accent: 'bg-emerald-600',
    bullets: [
      'Bulk QR code generation and printing',
      'Mobile scan-to-view & scan-to-report',
      'Weather-resistant label formats',
      'Custom branding on printed labels',
      'NFC tag support for high-value assets',
    ],
    mockup: 'qr-management',
  },
  {
    id: 'issue-tracking',
    icon: AlertCircle,
    title: 'Issue Tracking',
    tagline: 'From report to resolution in record time',
    description:
      'Streamline the entire issue lifecycle with AI-powered triage, automatic priority assignment, and real-time status tracking. Every stakeholder stays informed without chasing updates.',
    color: 'from-amber-500 to-orange-500',
    iconBg: 'bg-amber-50 dark:bg-amber-900/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
    accent: 'bg-amber-500',
    bullets: [
      'AI-assisted categorization and priority scoring',
      'Multi-channel reporting (web, mobile, QR scan)',
      'Real-time status notifications',
      'Technician assignment and workload balancing',
      'Photo and video evidence attachments',
    ],
    mockup: 'issue-tracking',
  },
  {
    id: 'predictive-maintenance',
    icon: Wrench,
    title: 'Predictive Maintenance',
    tagline: 'Fix it before it breaks — backed by AI',
    description:
      'AssetFlow\'s AI engine analyzes usage patterns, maintenance history, and health scores to predict failures before they happen. Reduce unplanned downtime by up to 47% and cut emergency repair costs dramatically.',
    color: 'from-violet-500 to-purple-500',
    iconBg: 'bg-violet-50 dark:bg-violet-900/20',
    iconColor: 'text-violet-600 dark:text-violet-400',
    accent: 'bg-violet-600',
    bullets: [
      'AI-powered health score calculation',
      'Automated preventive maintenance schedules',
      'Work order auto-generation',
      'Spare parts inventory integration',
      'Historical trend analysis and reporting',
    ],
    mockup: 'predictive-maintenance',
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Analytics & Reporting',
    tagline: 'Data-driven decisions at every level',
    description:
      'Executive dashboards with real-time KPIs, department-level health heatmaps, technician performance metrics, and cost analysis. Export to PDF, CSV, or push to your BI tools via API.',
    color: 'from-rose-500 to-pink-500',
    iconBg: 'bg-rose-50 dark:bg-rose-900/20',
    iconColor: 'text-rose-600 dark:text-rose-400',
    accent: 'bg-rose-600',
    bullets: [
      'Pre-built executive and operational dashboards',
      'Custom report builder with drag-and-drop',
      'Department and cost center breakdowns',
      'Scheduled report delivery via email',
      'API access for BI tool integration',
    ],
    mockup: 'analytics',
  },
  {
    id: 'sla-compliance',
    icon: Shield,
    title: 'SLA & Compliance',
    tagline: 'Never miss an SLA deadline again',
    description:
      'Automated SLA tracking with configurable thresholds, proactive breach alerts, and comprehensive audit trails. Meet regulatory requirements, pass audits with ease, and demonstrate accountability to every stakeholder.',
    color: 'from-slate-600 to-slate-800',
    iconBg: 'bg-slate-50 dark:bg-slate-800/50',
    iconColor: 'text-slate-600 dark:text-slate-400',
    accent: 'bg-slate-700',
    bullets: [
      'Configurable SLA thresholds by priority',
      'Proactive breach alerts and escalations',
      'Full immutable audit trail',
      'Compliance report generation (ISO, OSHA)',
      'Role-based access and data governance',
    ],
    mockup: 'sla-compliance',
  },
];

function AssetRegistryMockup() {
  return (
    <div className="w-full h-full bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
      <div className="bg-slate-50 dark:bg-slate-800 px-4 py-3 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-amber-400" /><div className="w-3 h-3 rounded-full bg-emerald-400" /></div>
        <div className="flex-1 bg-white dark:bg-slate-700 rounded-md px-3 py-1 text-xs text-slate-400 ml-2">assetflow.io/registry</div>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">Asset Registry</div>
          <div className="flex gap-2">
            <div className="px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs rounded-md font-medium">+ Add Asset</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[{ label: 'Total Assets', value: '2,847', color: 'text-blue-600' }, { label: 'Active', value: '2,491', color: 'text-emerald-600' }, { label: 'In Maintenance', value: '356', color: 'text-amber-600' }].map(s => (
            <div key={s.label} className="bg-slate-50 dark:bg-slate-800 rounded-lg p-2.5 text-center">
              <div className={`text-base font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          {[
            { name: 'HVAC Unit #A4-21', cat: 'HVAC', status: 'Active', health: 92 },
            { name: 'Compressor B-17', cat: 'Mechanical', status: 'Maintenance', health: 64 },
            { name: 'Forklift FL-003', cat: 'Vehicle', status: 'Active', health: 87 },
            { name: 'Server Rack SR-01', cat: 'IT', status: 'Active', health: 99 },
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="w-7 h-7 rounded-md bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                <Package className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-slate-800 dark:text-slate-100 truncate">{a.name}</div>
                <div className="text-xs text-slate-400">{a.cat}</div>
              </div>
              <div className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${a.status === 'Active' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'}`}>{a.status}</div>
              <div className="w-8 text-right text-xs font-semibold text-slate-600 dark:text-slate-300">{a.health}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function QRMockup() {
  return (
    <div className="w-full h-full bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
      <div className="bg-slate-50 dark:bg-slate-800 px-4 py-3 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-amber-400" /><div className="w-3 h-3 rounded-full bg-emerald-400" /></div>
        <div className="text-xs text-slate-500 ml-2 font-medium">QR Code Generator</div>
      </div>
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {['HVAC-A4-21', 'COMP-B-17', 'FL-003', 'SR-01'].map((code, i) => (
            <div key={i} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3 flex flex-col items-center gap-2 border border-slate-200 dark:border-slate-700">
              <div className="w-16 h-16 bg-white dark:bg-slate-700 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-600 p-1.5">
                <div className="w-full h-full grid grid-cols-5 gap-px">
                  {Array.from({ length: 25 }).map((_, j) => (
                    <div key={j} className={`rounded-sm ${[0,1,2,5,6,10,12,14,18,19,20,22,24].includes(j) ? 'bg-slate-800 dark:bg-slate-100' : 'bg-transparent'}`} />
                  ))}
                </div>
              </div>
              <div className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">{code}</div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Ready to print</div>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="flex-1 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold text-center">Print All (4)</div>
          <div className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium">Export PDF</div>
        </div>
      </div>
    </div>
  );
}

function IssueTrackingMockup() {
  const issues = [
    { id: '#1042', title: 'HVAC noise — Floor 3', priority: 'High', status: 'In Progress', time: '2h ago' },
    { id: '#1041', title: 'Leak at Compressor B-17', priority: 'Critical', status: 'Open', time: '4h ago' },
    { id: '#1040', title: 'Forklift battery low', priority: 'Medium', status: 'Resolved', time: '1d ago' },
    { id: '#1039', title: 'Server Room temp alert', priority: 'High', status: 'Open', time: '2d ago' },
  ];
  const priorityStyle = { Critical: 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400', High: 'bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400', Medium: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' };
  const statusStyle = { 'In Progress': 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400', Open: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300', Resolved: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' };
  return (
    <div className="w-full h-full bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
      <div className="bg-slate-50 dark:bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-700">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-amber-400" /><div className="w-3 h-3 rounded-full bg-emerald-400" /></div>
        <div className="text-xs font-medium text-slate-600 dark:text-slate-300">Issue Tracker</div>
        <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">+ New Issue</div>
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2 mb-3">
          {['All (12)', 'Open (5)', 'In Progress (4)', 'Resolved (3)'].map((tab, i) => (
            <div key={i} className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${i === 0 ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400'}`}>{tab}</div>
          ))}
        </div>
        {issues.map((issue, i) => (
          <div key={i} className="flex items-center gap-2.5 p-2.5 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors">
            <AlertCircle className={`w-3.5 h-3.5 flex-shrink-0 ${issue.priority === 'Critical' ? 'text-red-500' : issue.priority === 'High' ? 'text-orange-500' : 'text-amber-500'}`} />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-slate-800 dark:text-slate-100 truncate">{issue.title}</div>
              <div className="text-xs text-slate-400">{issue.id} · {issue.time}</div>
            </div>
            <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${priorityStyle[issue.priority] || 'bg-slate-100 text-slate-600'}`}>{issue.priority}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${statusStyle[issue.status]}`}>{issue.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PredictiveMockup() {
  const assets = [
    { name: 'Pump Unit P-7', health: 34, risk: 'High', nextService: '3 days' },
    { name: 'Conveyor C-2', health: 58, risk: 'Medium', nextService: '12 days' },
    { name: 'Boiler BL-1', health: 72, risk: 'Low', nextService: '28 days' },
    { name: 'HVAC A4-21', health: 91, risk: 'None', nextService: '60 days' },
  ];
  return (
    <div className="w-full h-full bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
      <div className="bg-slate-50 dark:bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-700">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-amber-400" /><div className="w-3 h-3 rounded-full bg-emerald-400" /></div>
        <div className="text-xs font-medium text-slate-600 dark:text-slate-300">Predictive Maintenance AI</div>
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
      </div>
      <div className="p-4 space-y-3">
        <div className="bg-violet-50 dark:bg-violet-900/20 rounded-lg p-3 border border-violet-200 dark:border-violet-800">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            <span className="text-xs font-semibold text-violet-700 dark:text-violet-300">AI Prediction Alert</span>
          </div>
          <p className="text-xs text-violet-600 dark:text-violet-400">Pump Unit P-7 has a 89% probability of failure within 72 hours based on vibration trends.</p>
        </div>
        {assets.map((a, i) => (
          <div key={i} className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-200">{a.name}</span>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${a.risk === 'High' ? 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400' : a.risk === 'Medium' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' : a.risk === 'Low' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>{a.risk} Risk</span>
                <span className="text-xs text-slate-400">Next: {a.nextService}</span>
              </div>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${a.health < 50 ? 'bg-red-500' : a.health < 70 ? 'bg-amber-500' : a.health < 85 ? 'bg-blue-500' : 'bg-emerald-500'}`} style={{ width: `${a.health}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  return (
    <div className="w-full h-full bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
      <div className="bg-slate-50 dark:bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-700">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-amber-400" /><div className="w-3 h-3 rounded-full bg-emerald-400" /></div>
        <div className="text-xs font-medium text-slate-600 dark:text-slate-300">Analytics Dashboard</div>
        <div className="text-xs text-slate-400">Last 30 days</div>
      </div>
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {[{ label: 'Issues Resolved', value: '847', change: '+12%', up: true }, { label: 'Avg Resolution', value: '4.2h', change: '-18%', up: false }, { label: 'Asset Uptime', value: '99.1%', change: '+0.4%', up: true }, { label: 'Cost Saved', value: '$42k', change: '+31%', up: true }].map((s, i) => (
            <div key={i} className="bg-slate-50 dark:bg-slate-800 rounded-lg p-2.5">
              <div className="text-sm font-bold text-slate-800 dark:text-slate-100">{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
              <div className={`text-xs font-medium mt-0.5 ${s.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-emerald-600 dark:text-emerald-400'}`}>{s.change}</div>
            </div>
          ))}
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
          <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Issue Volume — Last 7 Days</div>
          <div className="flex items-end gap-1 h-16">
            {[40, 65, 52, 80, 45, 70, 58].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-sm bg-blue-500/80 dark:bg-blue-400/70" style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <div key={i} className="flex-1 text-center text-xs text-slate-400">{d}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SLAMockup() {
  return (
    <div className="w-full h-full bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
      <div className="bg-slate-50 dark:bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-700">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-amber-400" /><div className="w-3 h-3 rounded-full bg-emerald-400" /></div>
        <div className="text-xs font-medium text-slate-600 dark:text-slate-300">SLA Compliance Center</div>
        <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Compliant</div>
      </div>
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {[{ label: 'SLA Met', value: '96.4%', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' }, { label: 'At Risk', value: '3', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' }, { label: 'Breached', value: '1', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' }].map(s => (
            <div key={s.label} className={`rounded-lg p-2.5 text-center ${s.bg}`}>
              <div className={`text-base font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {[{ name: 'Critical Issues', sla: '4h', status: 'On Track', pct: 92 }, { name: 'High Priority', sla: '24h', status: 'On Track', pct: 97 }, { name: 'Medium Priority', sla: '72h', status: 'At Risk', pct: 68 }, { name: 'Low Priority', sla: '1 week', status: 'On Track', pct: 99 }].map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200">{r.name}</span>
                  <span className={`text-xs font-semibold ${r.status === 'At Risk' ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>{r.pct}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${r.status === 'At Risk' ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${r.pct}%` }} />
                </div>
              </div>
              <div className="text-xs text-slate-400 w-10 text-right">{r.sla}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const MOCKUPS = {
  'asset-registry': AssetRegistryMockup,
  'qr-management': QRMockup,
  'issue-tracking': IssueTrackingMockup,
  'predictive-maintenance': PredictiveMockup,
  'analytics': AnalyticsMockup,
  'sla-compliance': SLAMockup,
};

export const metadata = {
  title: `Features — ${APP_NAME}`,
  description: 'Explore every tool your operations team needs — from asset registry and QR management to predictive maintenance and SLA compliance.',
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Built for enterprise operations teams
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
            Every tool your{' '}
            <span className="text-gradient">operations team</span>{' '}
            needs
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            {APP_NAME} unifies asset tracking, maintenance workflows, issue management,
            and compliance in one powerful platform — purpose-built for facilities of any size.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all hover:scale-[1.02]">
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors">
              View Pricing <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Overview Pills */}
      <section className="py-8 border-y border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {FEATURES.map(f => {
              const Icon = f.icon;
              return (
                <a key={f.id} href={`#${f.id}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm">
                  <Icon className="w-4 h-4" />
                  {f.title}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Feature Sections */}
      {FEATURES.map((feature, index) => {
        const Icon = feature.icon;
        const MockupComponent = MOCKUPS[feature.mockup];
        const isReversed = index % 2 === 1;
        return (
          <section
            key={feature.id}
            id={feature.id}
            className={`py-24 ${index % 2 === 0 ? 'bg-white dark:bg-slate-950' : 'bg-slate-50/60 dark:bg-slate-900/60'}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${isReversed ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                {/* Text */}
                <div className="space-y-6 animate-in-up">
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${feature.iconBg} text-sm font-semibold ${feature.iconColor}`}>
                    <Icon className="w-4 h-4" />
                    {feature.title}
                  </div>
                  <h2 className="text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                    {feature.tagline}
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                  <ul className="space-y-3">
                    {feature.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                        <div className={`mt-0.5 w-5 h-5 rounded-full ${feature.iconBg} flex items-center justify-center flex-shrink-0`}>
                          <CheckCircle className={`w-3 h-3 ${feature.iconColor}`} />
                        </div>
                        <span className="text-sm leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      href="/register"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      Explore {feature.title} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Mockup */}
                <div className="relative">
                  <div className={`absolute -inset-4 rounded-2xl bg-gradient-to-br ${feature.color} opacity-10 blur-2xl`} />
                  <div className="relative aspect-[4/3]">
                    <MockupComponent />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Feature Comparison Quick-View */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Everything included, no hidden extras</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Every plan includes all core features. Upgrade only for scale, integrations, or advanced controls.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Database, title: 'Unlimited Assets', desc: 'No caps on how many assets you can track.' },
              { icon: Users, title: 'Team Collaboration', desc: 'Role-based access for every team member.' },
              { icon: Activity, title: 'Real-Time Sync', desc: 'Changes propagate instantly across all devices.' },
              { icon: Lock, title: 'Enterprise Security', desc: 'SOC2 Type II, GDPR, and SSO out of the box.' },
              { icon: Globe, title: 'REST & Webhook API', desc: 'Integrate with any system your team uses.' },
              { icon: Bell, title: 'Smart Alerts', desc: 'Customizable notifications via email, SMS, Slack.' },
              { icon: Download, title: 'Data Exports', desc: 'Export everything as CSV, PDF, or JSON.' },
              { icon: RefreshCw, title: '99.9% Uptime SLA', desc: 'Guaranteed availability backed by our SLA.' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="glass-card rounded-xl p-5 card-hover">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 dark:bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to transform your operations?
          </h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Join 2,400+ facilities teams who manage smarter with {APP_NAME}. No credit card required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white gradient-brand shadow-brand hover:shadow-brand-lg transition-all hover:scale-[1.02]">
              Start Free Trial — 14 Days <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all">
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
