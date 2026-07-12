// ============================================================
// MOCK DATA — AssetFlow Enterprise Asset Management Platform
// ============================================================

export const MOCK_STATS = {
  totalAssets: 1284,
  activeAssets: 1102,
  maintenanceDue: 47,
  criticalIssues: 12,
  openIssues: 89,
  resolvedThisMonth: 234,
  totalTechnicians: 28,
  avgResolutionTime: '4.2h',
  assetUtilization: 86,
  maintenanceCost: 48200,
  costSavings: 12400,
  slaCompliance: 94.2,
};

export const MOCK_ASSETS = [
  { id: 'AST-001', name: 'Industrial Air Compressor A1', category: 'Mechanical', location: 'Building A - Floor 1', department: 'Manufacturing', status: 'active', healthScore: 92, lastMaintenance: '2024-11-15', nextMaintenance: '2025-02-15', purchaseDate: '2021-03-10', purchasePrice: 24500, currentValue: 18200, vendor: 'Atlas Copco', warrantyExpiry: '2026-03-10', serialNo: 'AC-2021-0310', model: 'GA37 VSD+', image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'AST-002', name: 'CNC Milling Machine B3', category: 'Machinery', location: 'Building B - Workshop', department: 'Production', status: 'maintenance', healthScore: 61, lastMaintenance: '2024-10-20', nextMaintenance: '2025-01-20', purchaseDate: '2020-07-15', purchasePrice: 185000, currentValue: 142000, vendor: 'Haas Automation', warrantyExpiry: '2025-07-15', serialNo: 'HAS-2020-0715', model: 'VF-2SS', image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'AST-003', name: 'Forklift Toyota 8FBN', category: 'Vehicle', location: 'Warehouse C', department: 'Logistics', status: 'active', healthScore: 88, lastMaintenance: '2024-12-01', nextMaintenance: '2025-03-01', purchaseDate: '2022-01-20', purchasePrice: 32000, currentValue: 26000, vendor: 'Toyota Industries', warrantyExpiry: '2027-01-20', serialNo: 'TOY-2022-0120', model: '8FBN25', image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'AST-004', name: 'HVAC Roof Unit D7', category: 'Electrical', location: 'Building D - Roof', department: 'Facilities', status: 'critical', healthScore: 34, lastMaintenance: '2024-08-10', nextMaintenance: '2024-12-10', purchaseDate: '2019-05-22', purchasePrice: 42000, currentValue: 28000, vendor: 'Carrier Corp', warrantyExpiry: '2024-05-22', serialNo: 'CAR-2019-0522', model: '50XCQ-012', image: 'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'AST-005', name: 'Conveyor Belt System E2', category: 'Mechanical', location: 'Building E - Production', department: 'Manufacturing', status: 'active', healthScore: 79, lastMaintenance: '2024-11-28', nextMaintenance: '2025-02-28', purchaseDate: '2021-09-14', purchasePrice: 67000, currentValue: 52000, vendor: 'Hytrol Conveyor', warrantyExpiry: '2026-09-14', serialNo: 'HYT-2021-0914', model: 'Model 190-EZ-BD', image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'AST-006', name: 'Server Rack - Primary DC', category: 'IT Equipment', location: 'Data Center - Room 1', department: 'IT', status: 'active', healthScore: 97, lastMaintenance: '2024-12-10', nextMaintenance: '2025-06-10', purchaseDate: '2023-02-08', purchasePrice: 89000, currentValue: 82000, vendor: 'Dell Technologies', warrantyExpiry: '2028-02-08', serialNo: 'DEL-2023-0208', model: 'PowerEdge R750', image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'AST-007', name: 'Fire Suppression System F1', category: 'Safety', location: 'Building F - All Floors', department: 'Safety', status: 'active', healthScore: 95, lastMaintenance: '2024-10-15', nextMaintenance: '2025-04-15', purchaseDate: '2020-11-30', purchasePrice: 145000, currentValue: 118000, vendor: 'Tyco Fire Protection', warrantyExpiry: '2025-11-30', serialNo: 'TYC-2020-1130', model: 'IFP-1000', image: 'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'AST-008', name: 'Electric Generator G3', category: 'Electrical', location: 'Generator Room B', department: 'Facilities', status: 'inactive', healthScore: 45, lastMaintenance: '2024-06-20', nextMaintenance: '2024-12-20', purchaseDate: '2018-04-05', purchasePrice: 95000, currentValue: 58000, vendor: 'Caterpillar Inc', warrantyExpiry: '2023-04-05', serialNo: 'CAT-2018-0405', model: 'XQ100', image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

export const MOCK_ISSUES = [
  { id: 'ISS-001', title: 'Air Compressor pressure drop — unexpected shutdown', assetId: 'AST-001', assetName: 'Industrial Air Compressor A1', reporter: 'John Carter', reporterRole: 'Operator', priority: 'critical', status: 'in_progress', category: 'Mechanical Failure', assignedTo: 'Mike Torres', department: 'Manufacturing', createdAt: '2025-01-08T09:15:00Z', updatedAt: '2025-01-08T14:30:00Z', dueAt: '2025-01-09T09:15:00Z', description: 'Air compressor experienced sudden pressure drop from 8 bar to 2 bar. Automatically shut down. Production line halted.', evidence: ['compressor_log.jpg', 'pressure_chart.png'], slaStatus: 'at_risk', estimatedCost: 2400 },
  { id: 'ISS-002', title: 'CNC machine spindle vibration — abnormal noise', assetId: 'AST-002', assetName: 'CNC Milling Machine B3', reporter: 'Sarah Chen', reporterRole: 'Technician', priority: 'high', status: 'open', category: 'Vibration/Noise', assignedTo: null, department: 'Production', createdAt: '2025-01-07T14:20:00Z', updatedAt: '2025-01-07T14:20:00Z', dueAt: '2025-01-10T14:20:00Z', description: 'Spindle producing abnormal vibration and grinding noise during high-speed operations above 8000 RPM.', evidence: ['spindle_video.mp4'], slaStatus: 'on_track', estimatedCost: 1800 },
  { id: 'ISS-003', title: 'Forklift battery charging failure', assetId: 'AST-003', assetName: 'Forklift Toyota 8FBN', reporter: 'David Park', reporterRole: 'Warehouse Operator', priority: 'medium', status: 'resolved', category: 'Electrical Issue', assignedTo: 'Lisa Wang', department: 'Logistics', createdAt: '2025-01-05T08:45:00Z', updatedAt: '2025-01-06T16:00:00Z', dueAt: '2025-01-08T08:45:00Z', description: 'Forklift battery not charging properly. Charge indicator shows error code E-24.', evidence: ['battery_error.jpg'], slaStatus: 'resolved', estimatedCost: 450, resolvedAt: '2025-01-06T16:00:00Z' },
  { id: 'ISS-004', title: 'HVAC unit leaking refrigerant — cooling loss', assetId: 'AST-004', assetName: 'HVAC Roof Unit D7', reporter: 'Emma Wilson', reporterRole: 'Facilities Staff', priority: 'critical', status: 'open', category: 'HVAC Issue', assignedTo: null, department: 'Facilities', createdAt: '2025-01-08T11:30:00Z', updatedAt: '2025-01-08T11:30:00Z', dueAt: '2025-01-09T11:30:00Z', description: 'HVAC unit on D-block roof showing signs of refrigerant leak. Building temperature rising. Staff complaints received.', evidence: ['hvac_leak.jpg', 'temp_log.csv'], slaStatus: 'breached', estimatedCost: 3200 },
  { id: 'ISS-005', title: 'Conveyor belt misalignment — intermittent stops', assetId: 'AST-005', assetName: 'Conveyor Belt System E2', reporter: 'Robert Kim', reporterRole: 'Production Lead', priority: 'high', status: 'in_progress', category: 'Mechanical Failure', assignedTo: 'James Lee', department: 'Manufacturing', createdAt: '2025-01-06T15:10:00Z', updatedAt: '2025-01-07T09:30:00Z', dueAt: '2025-01-09T15:10:00Z', description: 'Belt section 3 intermittently misaligning causing safety shutdown triggers. Estimated 15% production impact.', evidence: ['belt_photo.jpg'], slaStatus: 'on_track', estimatedCost: 890 },
  { id: 'ISS-006', title: 'Server rack temperature alarm triggered', assetId: 'AST-006', assetName: 'Server Rack - Primary DC', reporter: 'Alice Zhang', reporterRole: 'IT Admin', priority: 'high', status: 'resolved', category: 'Electrical Issue', assignedTo: 'Tom Brady', department: 'IT', createdAt: '2025-01-04T22:15:00Z', updatedAt: '2025-01-05T02:30:00Z', dueAt: '2025-01-05T04:15:00Z', description: 'Cooling fan failure caused temperature spike to 38°C. Thermal throttling activated.', evidence: ['temp_alert.png', 'fan_error.log'], slaStatus: 'resolved', estimatedCost: 320, resolvedAt: '2025-01-05T02:30:00Z' },
];

export const MOCK_TECHNICIANS = [
  { id: 'TECH-001', name: 'Mike Torres', avatar: 'MT', role: 'Senior Technician', specialization: 'Mechanical Systems', department: 'Maintenance', status: 'active', assignedJobs: 4, completedJobs: 187, rating: 4.9, availability: 'available', phone: '+1 (555) 101-0201', email: 'mike.torres@assetflow.com', certifications: ['ISO 9001', 'CMRP', 'Hydraulics'], joinDate: '2020-03-15' },
  { id: 'TECH-002', name: 'Lisa Wang', avatar: 'LW', role: 'Electrical Technician', specialization: 'Electrical & HVAC', department: 'Maintenance', status: 'active', assignedJobs: 3, completedJobs: 142, rating: 4.7, availability: 'busy', phone: '+1 (555) 101-0202', email: 'lisa.wang@assetflow.com', certifications: ['EPA 608', 'NATE', 'CEM'], joinDate: '2021-06-10' },
  { id: 'TECH-003', name: 'James Lee', avatar: 'JL', role: 'Mechanical Technician', specialization: 'Conveyor & Automation', department: 'Production Support', status: 'active', assignedJobs: 2, completedJobs: 98, rating: 4.6, availability: 'available', phone: '+1 (555) 101-0203', email: 'james.lee@assetflow.com', certifications: ['PLC Programming', 'Six Sigma Green Belt'], joinDate: 'TECH-2022-08-20' },
  { id: 'TECH-004', name: 'Sarah Chen', avatar: 'SC', role: 'Quality Technician', specialization: 'CNC & Precision Machinery', department: 'Production', status: 'active', assignedJobs: 5, completedJobs: 213, rating: 4.8, availability: 'busy', phone: '+1 (555) 101-0204', email: 'sarah.chen@assetflow.com', certifications: ['CMM Operation', 'ISO/IEC 17025', 'ASQ CQT'], joinDate: '2019-11-05' },
  { id: 'TECH-005', name: 'Tom Brady', avatar: 'TB', role: 'IT Systems Technician', specialization: 'IT Infrastructure', department: 'IT', status: 'on_leave', assignedJobs: 0, completedJobs: 156, rating: 4.5, availability: 'off', phone: '+1 (555) 101-0205', email: 'tom.brady@assetflow.com', certifications: ['CompTIA A+', 'Cisco CCNA', 'ITIL v4'], joinDate: '2021-02-28' },
];

export const MOCK_CATEGORIES = [
  { id: 'CAT-001', name: 'Mechanical', icon: 'Cog', assetCount: 312, color: '#3B82F6' },
  { id: 'CAT-002', name: 'Electrical', icon: 'Zap', assetCount: 248, color: '#F59E0B' },
  { id: 'CAT-003', name: 'Machinery', icon: 'Wrench', assetCount: 187, color: '#8B5CF6' },
  { id: 'CAT-004', name: 'Vehicle', icon: 'Truck', assetCount: 94, color: '#10B981' },
  { id: 'CAT-005', name: 'IT Equipment', icon: 'Monitor', assetCount: 203, color: '#6366F1' },
  { id: 'CAT-006', name: 'Safety', icon: 'Shield', assetCount: 89, color: '#EF4444' },
  { id: 'CAT-007', name: 'HVAC', icon: 'Wind', assetCount: 76, color: '#06B6D4' },
  { id: 'CAT-008', name: 'Buildings', icon: 'Building2', assetCount: 75, color: '#84CC16' },
];

export const MOCK_LOCATIONS = [
  { id: 'LOC-001', name: 'Building A - Floor 1', type: 'Production', assetCount: 145, building: 'Building A' },
  { id: 'LOC-002', name: 'Building B - Workshop', type: 'Workshop', assetCount: 203, building: 'Building B' },
  { id: 'LOC-003', name: 'Warehouse C', type: 'Warehouse', assetCount: 89, building: 'Building C' },
  { id: 'LOC-004', name: 'Building D - Roof', type: 'Mechanical Room', assetCount: 34, building: 'Building D' },
  { id: 'LOC-005', name: 'Building E - Production', type: 'Production', assetCount: 178, building: 'Building E' },
  { id: 'LOC-006', name: 'Data Center - Room 1', type: 'IT Room', assetCount: 67, building: 'Building F' },
];

export const MOCK_NOTIFICATIONS = [
  { id: 'N001', type: 'critical', title: 'Critical Issue: HVAC Leak Detected', message: 'HVAC Roof Unit D7 has a critical refrigerant leak. Immediate attention required.', time: '5 min ago', read: false, link: '/admin/issues/ISS-004' },
  { id: 'N002', type: 'warning', title: 'SLA Breach Warning', message: 'Issue ISS-004 is approaching SLA deadline. 2 hours remaining.', time: '15 min ago', read: false, link: '/admin/issues/ISS-004' },
  { id: 'N003', type: 'info', title: 'Maintenance Scheduled', message: 'Preventive maintenance for CNC Machine B3 scheduled for tomorrow 09:00.', time: '1 hour ago', read: false, link: '/admin/assets/AST-002' },
  { id: 'N004', type: 'success', title: 'Issue Resolved', message: 'Server Rack temperature alarm resolved by Tom Brady in 2h 15m.', time: '3 hours ago', read: true, link: '/admin/issues/ISS-006' },
  { id: 'N005', type: 'warning', title: 'Warranty Expiring Soon', message: 'Industrial Air Compressor A1 warranty expires in 14 months.', time: '1 day ago', read: true, link: '/admin/assets/AST-001' },
  { id: 'N006', type: 'info', title: 'New Technician Assigned', message: 'James Lee has been assigned to conveyor belt issue ISS-005.', time: '2 days ago', read: true, link: '/admin/issues/ISS-005' },
];

export const MOCK_AUDIT_LOGS = [
  { id: 'AUD-001', action: 'Asset Created', entity: 'Asset', entityId: 'AST-008', user: 'Admin User', userRole: 'Administrator', ip: '192.168.1.42', timestamp: '2025-01-08T15:30:00Z', details: 'New asset "Electric Generator G3" added to system' },
  { id: 'AUD-002', action: 'Issue Assigned', entity: 'Issue', entityId: 'ISS-005', user: 'Sarah Mitchell', userRole: 'Supervisor', ip: '192.168.1.18', timestamp: '2025-01-07T09:30:00Z', details: 'Issue ISS-005 assigned to James Lee' },
  { id: 'AUD-003', action: 'Issue Resolved', entity: 'Issue', entityId: 'ISS-006', user: 'Tom Brady', userRole: 'Technician', ip: '10.0.0.55', timestamp: '2025-01-05T02:30:00Z', details: 'Server rack cooling issue resolved. Fan unit replaced.' },
  { id: 'AUD-004', action: 'Asset Status Changed', entity: 'Asset', entityId: 'AST-002', user: 'Mike Torres', userRole: 'Senior Technician', ip: '10.0.0.62', timestamp: '2025-01-06T11:00:00Z', details: 'Asset status changed from "active" to "maintenance"' },
  { id: 'AUD-005', action: 'QR Code Generated', entity: 'Asset', entityId: 'AST-001', user: 'Admin User', userRole: 'Administrator', ip: '192.168.1.42', timestamp: '2025-01-03T14:20:00Z', details: 'QR code regenerated for asset AST-001' },
  { id: 'AUD-006', action: 'User Role Updated', entity: 'User', entityId: 'USR-012', user: 'Admin User', userRole: 'Administrator', ip: '192.168.1.42', timestamp: '2025-01-02T10:15:00Z', details: 'User role changed from Reporter to Supervisor' },
];

export const MOCK_CHART_DATA = {
  issuesTrend: [
    { month: 'Jul', open: 45, resolved: 38, critical: 8 },
    { month: 'Aug', open: 52, resolved: 48, critical: 11 },
    { month: 'Sep', open: 38, resolved: 45, critical: 6 },
    { month: 'Oct', open: 61, resolved: 55, critical: 14 },
    { month: 'Nov', open: 49, resolved: 58, critical: 9 },
    { month: 'Dec', open: 43, resolved: 52, critical: 7 },
    { month: 'Jan', open: 89, resolved: 234, critical: 12 },
  ],
  assetHealth: [
    { name: 'Excellent (90-100)', value: 412, fill: '#10B981' },
    { name: 'Good (70-89)', value: 378, fill: '#3B82F6' },
    { name: 'Fair (50-69)', value: 289, fill: '#F59E0B' },
    { name: 'Poor (< 50)', value: 205, fill: '#EF4444' },
  ],
  maintenanceCost: [
    { month: 'Jul', planned: 12000, unplanned: 4500 },
    { month: 'Aug', planned: 11500, unplanned: 6200 },
    { month: 'Sep', planned: 13200, unplanned: 3800 },
    { month: 'Oct', planned: 14800, unplanned: 7100 },
    { month: 'Nov', planned: 12600, unplanned: 5400 },
    { month: 'Dec', planned: 11200, unplanned: 4100 },
    { month: 'Jan', planned: 13500, unplanned: 6800 },
  ],
  categoryBreakdown: [
    { category: 'Mechanical', assets: 312, issues: 28, health: 76 },
    { category: 'Electrical', assets: 248, issues: 19, health: 82 },
    { category: 'Machinery', assets: 187, issues: 23, health: 68 },
    { category: 'Vehicle', assets: 94, issues: 8, health: 88 },
    { category: 'IT', assets: 203, issues: 6, health: 94 },
    { category: 'Safety', assets: 89, issues: 3, health: 97 },
  ],
  technicianPerformance: [
    { name: 'Mike Torres', completed: 48, avgTime: 3.8, rating: 4.9 },
    { name: 'Lisa Wang', completed: 42, avgTime: 4.2, rating: 4.7 },
    { name: 'James Lee', completed: 35, avgTime: 5.1, rating: 4.6 },
    { name: 'Sarah Chen', completed: 56, avgTime: 3.5, rating: 4.8 },
    { name: 'Tom Brady', completed: 29, avgTime: 4.8, rating: 4.5 },
  ],
};

export const MOCK_MAINTENANCE_SCHEDULE = [
  { id: 'MS-001', assetId: 'AST-001', assetName: 'Industrial Air Compressor A1', type: 'Preventive', scheduledDate: '2025-02-15', assignedTo: 'Mike Torres', estimatedHours: 4, parts: ['Oil Filter', 'Air Filter', 'Belt Set'], estimatedCost: 1200 },
  { id: 'MS-002', assetId: 'AST-003', assetName: 'Forklift Toyota 8FBN', type: 'Preventive', scheduledDate: '2025-03-01', assignedTo: 'James Lee', estimatedHours: 3, parts: ['Brake Pads', 'Hydraulic Fluid'], estimatedCost: 780 },
  { id: 'MS-003', assetId: 'AST-005', assetName: 'Conveyor Belt System E2', type: 'Inspection', scheduledDate: '2025-02-28', assignedTo: 'Sarah Chen', estimatedHours: 2, parts: ['Belt Tensioner'], estimatedCost: 350 },
  { id: 'MS-004', assetId: 'AST-006', assetName: 'Server Rack - Primary DC', type: 'Preventive', scheduledDate: '2025-06-10', assignedTo: 'Tom Brady', estimatedHours: 2, parts: ['Cooling Fans x4'], estimatedCost: 420 },
  { id: 'MS-005', assetId: 'AST-007', assetName: 'Fire Suppression System F1', type: 'Certification', scheduledDate: '2025-04-15', assignedTo: 'Lisa Wang', estimatedHours: 6, parts: ['Pressure Gauge', 'Sprinkler Heads x12'], estimatedCost: 2400 },
];

export const MOCK_USERS = [
  { id: 'USR-001', name: 'Admin User', email: 'admin@assetflow.com', role: 'administrator', avatar: 'AU', department: 'Management', status: 'active', lastLogin: '2025-01-08T15:00:00Z', joinDate: '2019-01-01' },
  { id: 'USR-002', name: 'Sarah Mitchell', email: 'sarah.mitchell@assetflow.com', role: 'supervisor', avatar: 'SM', department: 'Operations', status: 'active', lastLogin: '2025-01-08T11:30:00Z', joinDate: '2020-06-15' },
  { id: 'USR-003', name: 'Mike Torres', email: 'mike.torres@assetflow.com', role: 'technician', avatar: 'MT', department: 'Maintenance', status: 'active', lastLogin: '2025-01-08T14:45:00Z', joinDate: '2020-03-15' },
  { id: 'USR-004', name: 'John Carter', email: 'john.carter@assetflow.com', role: 'reporter', avatar: 'JC', department: 'Manufacturing', status: 'active', lastLogin: '2025-01-08T09:00:00Z', joinDate: '2021-09-01' },
];

export const NAV_ITEMS_ADMIN = [
  { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
  {
    label: 'Assets',
    icon: 'Package',
    children: [
      { label: 'All Assets', href: '/admin/assets', icon: 'List' },
      { label: 'Categories', href: '/admin/assets/categories', icon: 'Tag' },
      { label: 'Locations', href: '/admin/assets/locations', icon: 'MapPin' },
      { label: 'QR Management', href: '/admin/assets/qr', icon: 'QrCode' },
      { label: 'Import / Export', href: '/admin/assets/import', icon: 'Upload' },
    ],
  },
  {
    label: 'Issues',
    icon: 'AlertCircle',
    children: [
      { label: 'All Issues', href: '/admin/issues', icon: 'List' },
      { label: 'Assignments', href: '/admin/issues/assignments', icon: 'UserCheck' },
      { label: 'Issue Workflow', href: '/admin/issues/workflow', icon: 'GitBranch' },
    ],
  },
  {
    label: 'Maintenance',
    icon: 'Wrench',
    children: [
      { label: 'Schedule', href: '/admin/maintenance', icon: 'Calendar' },
      { label: 'Work Orders', href: '/admin/maintenance/orders', icon: 'ClipboardList' },
    ],
  },
  { label: 'People', icon: 'Users', children: [
      { label: 'Technicians', href: '/admin/technicians', icon: 'HardHat' },
      { label: 'Supervisors', href: '/admin/supervisors', icon: 'UserCog' },
      { label: 'Reporters', href: '/admin/reporters', icon: 'UserRound' },
    ]
  },
  { label: 'Analytics', href: '/admin/analytics', icon: 'BarChart3' },
  { label: 'Reports', href: '/admin/reports', icon: 'FileBarChart' },
  { label: 'Audit Logs', href: '/admin/audit', icon: 'ScrollText' },
  { label: 'Notifications', href: '/admin/notifications', icon: 'Bell' },
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
];

export const PRIORITY_CONFIG = {
  low: { label: 'Low', color: 'text-slate-600', bg: 'bg-slate-100', border: 'border-slate-200', dot: 'bg-slate-400' },
  medium: { label: 'Medium', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200', dot: 'bg-amber-400' },
  high: { label: 'High', color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-200', dot: 'bg-orange-500' },
  critical: { label: 'Critical', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-500' },
};

export const STATUS_CONFIG = {
  open: { label: 'Open', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200' },
  in_progress: { label: 'In Progress', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
  resolved: { label: 'Resolved', color: 'text-green-700', bg: 'bg-green-50', border: 'border-green-200' },
  closed: { label: 'Closed', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
  active: { label: 'Active', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  inactive: { label: 'Inactive', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
  maintenance: { label: 'Maintenance', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
  critical: { label: 'Critical', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
};
