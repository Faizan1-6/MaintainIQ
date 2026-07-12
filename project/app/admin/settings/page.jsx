'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/shared/DashboardLayout';
import {
  Settings, Bell, Shield, Plug, Users, Save, Building2, Globe, Clock,
  Upload, Eye, EyeOff, Plus, Trash2, Check, AlertTriangle, Key,
  Mail, Smartphone, MessageSquare, Monitor, Lock, LogOut, Wifi,
  ChevronRight, Info,
} from 'lucide-react';

const TABS = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'integrations', label: 'Integrations', icon: Plug },
  { id: 'team', label: 'Team', icon: Users },
];

const Toggle = ({ checked, onChange, disabled = false }) => (
  <button
    onClick={() => !disabled && onChange(!checked)}
    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${
      checked ? 'gradient-brand' : 'bg-slate-200 dark:bg-slate-700'
    } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
  >
    <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
  </button>
);

const SettingRow = ({ label, description, children }) => (
  <div className="flex items-center justify-between py-3.5 border-b border-slate-100 dark:border-slate-800 last:border-0">
    <div className="flex-1 pr-6">
      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</div>
      {description && <div className="text-xs text-slate-400 mt-0.5">{description}</div>}
    </div>
    <div className="flex-shrink-0">{children}</div>
  </div>
);

const SaveButton = ({ onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg gradient-brand shadow-brand hover:opacity-90 transition-opacity"
  >
    <Save className="w-4 h-4" /> Save Changes
  </button>
);

const SaveToast = ({ show }) =>
  show ? (
    <div className="fixed bottom-6 right-6 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm font-medium animate-in-up z-50">
      <Check className="w-4 h-4" /> Settings saved successfully!
    </div>
  ) : null;

// ─── General Tab ───────────────────────────────────────────
const GeneralTab = ({ onSave }) => {
  const [form, setForm] = useState({
    companyName: 'AssetFlow Enterprise',
    timezone: 'America/New_York',
    language: 'en-US',
    dateFormat: 'MMM DD, YYYY',
    currency: 'USD',
    assetIdPrefix: 'AST',
  });

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <div className="space-y-5">
      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Company Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Company Name</label>
            <input value={form.companyName} onChange={set('companyName')}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Company Logo</label>
            <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-500">Drop logo here or <span className="text-blue-600">browse</span></p>
              <p className="text-xs text-slate-400 mt-1">PNG, SVG up to 2MB</p>
            </div>
          </div>
          {[
            { key: 'timezone', label: 'Timezone', options: ['America/New_York', 'America/Chicago', 'America/Los_Angeles', 'Europe/London', 'Europe/Paris', 'Asia/Tokyo'] },
            { key: 'language', label: 'Language', options: ['en-US', 'en-GB', 'es-ES', 'fr-FR', 'de-DE', 'ja-JP'] },
            { key: 'dateFormat', label: 'Date Format', options: ['MMM DD, YYYY', 'DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'] },
            { key: 'currency', label: 'Currency', options: ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'] },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{field.label}</label>
              <select value={form[field.key]} onChange={set(field.key)}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-300">
                {field.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Asset ID Prefix</label>
            <input value={form.assetIdPrefix} onChange={set('assetIdPrefix')}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all" />
          </div>
        </div>
      </div>
      <div className="flex justify-end"><SaveButton onClick={onSave} /></div>
    </div>
  );
};

// ─── Notifications Tab ──────────────────────────────────────
const NotificationsTab = ({ onSave }) => {
  const [email, setEmail] = useState({ criticalIssue: true, newIssue: true, issueResolved: false, maintenanceDue: true, warrantyExpiry: true, dailyDigest: false });
  const [push, setPush] = useState({ criticalIssue: true, newIssue: false, issueResolved: false, maintenanceDue: false, warrantyExpiry: false, dailyDigest: false });

  const eventLabels = [
    { key: 'criticalIssue', label: 'Critical Issue Reported', desc: 'Immediate notification for critical priority issues' },
    { key: 'newIssue', label: 'New Issue Created', desc: 'When any new issue is reported in the system' },
    { key: 'issueResolved', label: 'Issue Resolved', desc: 'When a technician closes an issue' },
    { key: 'maintenanceDue', label: 'Maintenance Due', desc: 'Reminder 48h before scheduled maintenance' },
    { key: 'warrantyExpiry', label: 'Warranty Expiring', desc: '30-day advance warning for warranty expiry' },
    { key: 'dailyDigest', label: 'Daily Digest', desc: 'End-of-day summary of all activities' },
  ];

  return (
    <div className="space-y-5">
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Mail className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-slate-900 dark:text-white">Email Notifications</h3>
        </div>
        {eventLabels.map((e) => (
          <SettingRow key={e.key} label={e.label} description={e.desc}>
            <Toggle checked={email[e.key]} onChange={(v) => setEmail((p) => ({ ...p, [e.key]: v }))} />
          </SettingRow>
        ))}
      </div>
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Smartphone className="w-4 h-4 text-purple-600" />
          <h3 className="font-semibold text-slate-900 dark:text-white">Push Notifications</h3>
        </div>
        {eventLabels.map((e) => (
          <SettingRow key={e.key} label={e.label} description={e.desc}>
            <Toggle checked={push[e.key]} onChange={(v) => setPush((p) => ({ ...p, [e.key]: v }))} />
          </SettingRow>
        ))}
      </div>
      <div className="flex justify-end"><SaveButton onClick={onSave} /></div>
    </div>
  );
};

// ─── Security Tab ───────────────────────────────────────────
const SecurityTab = ({ onSave }) => {
  const [twoFA, setTwoFA] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState('60');
  const [minLength, setMinLength] = useState('8');
  const [requireSpecial, setRequireSpecial] = useState(true);
  const [requireNumber, setRequireNumber] = useState(true);
  const [ipWhitelist, setIpWhitelist] = useState(['192.168.1.0/24', '10.0.0.0/8']);
  const [newIp, setNewIp] = useState('');

  return (
    <div className="space-y-5">
      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Lock className="w-4 h-4 text-blue-600" /> Password Policy
        </h3>
        <SettingRow label="Minimum Password Length" description="Minimum characters required">
          <select value={minLength} onChange={(e) => setMinLength(e.target.value)}
            className="px-3 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 focus:outline-none">
            {['6', '8', '10', '12', '16'].map((v) => <option key={v}>{v} characters</option>)}
          </select>
        </SettingRow>
        <SettingRow label="Require Special Characters" description="Must include !@#$%^&*">
          <Toggle checked={requireSpecial} onChange={setRequireSpecial} />
        </SettingRow>
        <SettingRow label="Require Numbers" description="Password must contain at least one digit">
          <Toggle checked={requireNumber} onChange={setRequireNumber} />
        </SettingRow>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-600" /> Authentication
        </h3>
        <SettingRow label="Two-Factor Authentication" description="Require 2FA for all admin accounts">
          <Toggle checked={twoFA} onChange={setTwoFA} />
        </SettingRow>
        <SettingRow label="Session Timeout" description="Automatically log out after inactivity">
          <select value={sessionTimeout} onChange={(e) => setSessionTimeout(e.target.value)}
            className="px-3 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 focus:outline-none">
            {['15', '30', '60', '120', '480'].map((v) => <option key={v}>{v} minutes</option>)}
          </select>
        </SettingRow>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Wifi className="w-4 h-4 text-amber-600" /> IP Whitelist
        </h3>
        <p className="text-xs text-slate-400 mb-3">Only allow access from these IP ranges</p>
        <div className="space-y-2 mb-3">
          {ipWhitelist.map((ip) => (
            <div key={ip} className="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{ip}</span>
              <button onClick={() => setIpWhitelist((prev) => prev.filter((x) => x !== ip))}
                className="text-red-400 hover:text-red-600 transition-colors">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={newIp} onChange={(e) => setNewIp(e.target.value)} placeholder="e.g. 203.0.113.0/24"
            className="flex-1 px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all" />
          <button
            onClick={() => { if (newIp.trim()) { setIpWhitelist((p) => [...p, newIp.trim()]); setNewIp(''); } }}
            className="px-3 py-2 text-sm font-medium text-white gradient-brand rounded-lg hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex justify-end"><SaveButton onClick={onSave} /></div>
    </div>
  );
};

// ─── Integrations Tab ───────────────────────────────────────
const IntegrationsTab = ({ onSave }) => {
  const [integrations, setIntegrations] = useState({
    slack: false, email: true, sms: false, jira: false, teams: false, webhook: false,
  });

  const items = [
    { key: 'slack', label: 'Slack', desc: 'Send notifications to Slack channels', color: 'bg-purple-50', textColor: 'text-purple-700', icon: MessageSquare },
    { key: 'email', label: 'SMTP Email', desc: 'Send email notifications via custom SMTP', color: 'bg-blue-50', textColor: 'text-blue-700', icon: Mail },
    { key: 'sms', label: 'SMS (Twilio)', desc: 'Send SMS alerts for critical issues', color: 'bg-emerald-50', textColor: 'text-emerald-700', icon: Smartphone },
    { key: 'jira', label: 'Jira', desc: 'Sync issues with your Jira project board', color: 'bg-blue-50', textColor: 'text-blue-700', icon: Monitor },
    { key: 'teams', label: 'Microsoft Teams', desc: 'Post notifications in Teams channels', color: 'bg-indigo-50', textColor: 'text-indigo-700', icon: Users },
    { key: 'webhook', label: 'Webhooks', desc: 'Send custom HTTP webhooks on events', color: 'bg-amber-50', textColor: 'text-amber-700', icon: Plug },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.key} className={`glass-card rounded-xl p-4 ${integrations[item.key] ? 'ring-2 ring-blue-500/20' : ''}`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center`}>
                <item.icon className={`w-5 h-5 ${item.textColor}`} />
              </div>
              <Toggle
                checked={integrations[item.key]}
                onChange={(v) => setIntegrations((p) => ({ ...p, [item.key]: v }))}
              />
            </div>
            <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{item.label}</h4>
            <p className="text-xs text-slate-400 mt-0.5 mb-3">{item.desc}</p>
            <button className={`text-xs font-medium ${integrations[item.key] ? 'text-blue-600' : 'text-slate-400'} flex items-center gap-1`}>
              Configure <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
      <div className="flex justify-end"><SaveButton onClick={onSave} /></div>
    </div>
  );
};

// ─── Team Tab ───────────────────────────────────────────────
const TeamTab = ({ onSave }) => {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('technician');

  const team = [
    { name: 'Admin User', email: 'admin@assetflow.com', role: 'administrator', avatar: 'AU', status: 'active', lastLogin: '2 min ago' },
    { name: 'Sarah Mitchell', email: 'sarah.mitchell@assetflow.com', role: 'supervisor', avatar: 'SM', status: 'active', lastLogin: '1h ago' },
    { name: 'Mike Torres', email: 'mike.torres@assetflow.com', role: 'technician', avatar: 'MT', status: 'active', lastLogin: '30m ago' },
    { name: 'John Carter', email: 'john.carter@assetflow.com', role: 'reporter', avatar: 'JC', status: 'active', lastLogin: '3h ago' },
  ];

  const roleColors = {
    administrator: 'bg-red-50 text-red-700',
    supervisor: 'bg-purple-50 text-purple-700',
    technician: 'bg-blue-50 text-blue-700',
    reporter: 'bg-slate-100 text-slate-600',
  };

  return (
    <div className="space-y-5">
      {/* Invite */}
      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Invite Team Member</h3>
        <div className="flex flex-wrap gap-3">
          <input value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="email@company.com" type="email"
            className="flex-1 min-w-[200px] px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all" />
          <select value={inviteRole} onChange={(e) => setInviteRole(e.target.value)}
            className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none text-slate-700 dark:text-slate-300">
            <option value="administrator">Administrator</option>
            <option value="supervisor">Supervisor</option>
            <option value="technician">Technician</option>
            <option value="reporter">Reporter</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white gradient-brand rounded-lg hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Send Invite
          </button>
        </div>
      </div>

      {/* Team Members */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-semibold text-slate-900 dark:text-white">Team Members</h3>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-slate-800/50">
          {team.map((member) => (
            <div key={member.email} className="flex items-center justify-between px-5 py-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full gradient-brand flex items-center justify-center text-white text-sm font-bold">
                  {member.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-700 dark:text-slate-300">{member.name}</div>
                  <div className="text-xs text-slate-400">{member.email} · Last login {member.lastLogin}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${roleColors[member.role]}`}>
                  {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                </span>
                <button className="text-xs text-blue-600 hover:underline">Edit</button>
                <button className="text-xs text-red-500 hover:underline">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-end"><SaveButton onClick={onSave} /></div>
    </div>
  );
};

// ─── Main Page ─────────────────────────────────────────────
export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <DashboardLayout title="Settings" role="admin">
      <SaveToast show={saved} />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">Manage your AssetFlow configuration and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Sidebar Nav */}
        <div className="lg:w-56 flex-shrink-0">
          <nav className="glass-card rounded-2xl p-2 space-y-0.5">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {activeTab === tab.id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {activeTab === 'general' && <GeneralTab onSave={handleSave} />}
          {activeTab === 'notifications' && <NotificationsTab onSave={handleSave} />}
          {activeTab === 'security' && <SecurityTab onSave={handleSave} />}
          {activeTab === 'integrations' && <IntegrationsTab onSave={handleSave} />}
          {activeTab === 'team' && <TeamTab onSave={handleSave} />}
        </div>
      </div>
    </DashboardLayout>
  );
}
