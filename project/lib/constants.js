export const APP_NAME = 'AssetFlow';
export const APP_TAGLINE = 'Enterprise Asset Management';
export const APP_VERSION = '2.4.1';

export const ROLES = {
  ADMIN: 'administrator',
  SUPERVISOR: 'supervisor',
  TECHNICIAN: 'technician',
  REPORTER: 'reporter',
};

export const ASSET_STATUSES = ['active', 'inactive', 'maintenance', 'critical', 'disposed'];
export const ISSUE_STATUSES = ['open', 'in_progress', 'resolved', 'closed', 'duplicate'];
export const PRIORITIES = ['low', 'medium', 'high', 'critical'];

export const DEPARTMENTS = [
  'Manufacturing', 'Production', 'Logistics', 'Facilities', 'IT',
  'Safety', 'Quality', 'Engineering', 'Operations', 'Finance',
];

export const ASSET_CATEGORIES = [
  'Mechanical', 'Electrical', 'Machinery', 'Vehicle', 'IT Equipment',
  'Safety', 'HVAC', 'Buildings', 'Tools', 'Instrumentation',
];

export const ISSUE_CATEGORIES = [
  'Mechanical Failure', 'Electrical Issue', 'HVAC Issue', 'Vibration/Noise',
  'Leakage', 'Software/Firmware', 'Safety Hazard', 'Performance Degradation',
  'Structural Damage', 'Calibration', 'Consumable Replacement', 'Other',
];

export const SLA_THRESHOLDS = {
  critical: 4,   // hours
  high: 24,      // hours
  medium: 72,    // hours
  low: 168,      // hours (1 week)
};

export const HEALTH_SCORE_THRESHOLDS = {
  excellent: 90,
  good: 70,
  fair: 50,
  poor: 0,
};

export const HEALTH_SCORE_COLORS = {
  excellent: { text: 'text-emerald-600', bg: 'bg-emerald-500', light: 'bg-emerald-50 text-emerald-700' },
  good: { text: 'text-blue-600', bg: 'bg-blue-500', light: 'bg-blue-50 text-blue-700' },
  fair: { text: 'text-amber-600', bg: 'bg-amber-500', light: 'bg-amber-50 text-amber-700' },
  poor: { text: 'text-red-600', bg: 'bg-red-500', light: 'bg-red-50 text-red-700' },
};

export function getHealthLabel(score) {
  if (score >= HEALTH_SCORE_THRESHOLDS.excellent) return 'excellent';
  if (score >= HEALTH_SCORE_THRESHOLDS.good) return 'good';
  if (score >= HEALTH_SCORE_THRESHOLDS.fair) return 'fair';
  return 'poor';
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatDateTime(dateString) {
  return new Date(dateString).toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function timeAgo(dateString) {
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(dateString);
}
