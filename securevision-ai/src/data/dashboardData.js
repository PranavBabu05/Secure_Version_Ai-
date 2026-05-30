export const kpiData = {
  activeUsers: 2847,
  threatScore: 72,
  failedLogins: 156,
  activeSessions: 423,
  securityAlerts: 38,
};

export const threatTrends = [
  { month: 'Jan', threats: 45, blocked: 42, resolved: 40 },
  { month: 'Feb', threats: 52, blocked: 48, resolved: 45 },
  { month: 'Mar', threats: 38, blocked: 36, resolved: 35 },
  { month: 'Apr', threats: 65, blocked: 60, resolved: 58 },
  { month: 'May', threats: 48, blocked: 45, resolved: 43 },
  { month: 'Jun', threats: 72, blocked: 68, resolved: 65 },
  { month: 'Jul', threats: 55, blocked: 52, resolved: 50 },
  { month: 'Aug', threats: 80, blocked: 75, resolved: 72 },
  { month: 'Sep', threats: 63, blocked: 60, resolved: 58 },
  { month: 'Oct', threats: 90, blocked: 85, resolved: 82 },
  { month: 'Nov', threats: 75, blocked: 70, resolved: 68 },
  { month: 'Dec', threats: 58, blocked: 55, resolved: 52 },
];

export const loginAnalytics = [
  { day: 'Mon', successful: 420, failed: 23 },
  { day: 'Tue', successful: 380, failed: 18 },
  { day: 'Wed', successful: 450, failed: 31 },
  { day: 'Thu', successful: 390, failed: 15 },
  { day: 'Fri', successful: 510, failed: 28 },
  { day: 'Sat', successful: 180, failed: 8 },
  { day: 'Sun', successful: 150, failed: 5 },
];

export const securityOverview = [
  { name: 'Firewall', value: 95, color: '#22C55E' },
  { name: 'Encryption', value: 88, color: '#3B82F6' },
  { name: 'Access Control', value: 76, color: '#06B6D4' },
  { name: 'Monitoring', value: 92, color: '#8B5CF6' },
  { name: 'Compliance', value: 84, color: '#FACC15' },
];

export const userActivity = [
  { hour: '00:00', users: 45 },
  { hour: '04:00', users: 23 },
  { hour: '08:00', users: 180 },
  { hour: '12:00', users: 320 },
  { hour: '16:00', users: 280 },
  { hour: '20:00', users: 150 },
  { hour: '23:00', users: 65 },
];

export const recentAlerts = [
  { id: 1, type: 'Brute Force Attack', severity: 'critical', source: '192.168.1.45', time: '2026-05-30T10:23:00', status: 'Active' },
  { id: 2, type: 'Suspicious Login', severity: 'high', source: '10.0.0.23', time: '2026-05-30T09:45:00', status: 'Investigating' },
  { id: 3, type: 'Malware Detected', severity: 'critical', source: 'Server-DB-01', time: '2026-05-30T08:12:00', status: 'Quarantined' },
  { id: 4, type: 'Unauthorized Access', severity: 'high', source: '172.16.0.88', time: '2026-05-29T22:30:00', status: 'Blocked' },
  { id: 5, type: 'Data Exfiltration Attempt', severity: 'critical', source: 'User-4521', time: '2026-05-29T18:15:00', status: 'Active' },
  { id: 6, type: 'Phishing Email', severity: 'medium', source: 'external@mail.com', time: '2026-05-29T14:00:00', status: 'Resolved' },
  { id: 7, type: 'DDoS Attack', severity: 'high', source: 'Multiple IPs', time: '2026-05-29T11:30:00', status: 'Mitigated' },
  { id: 8, type: 'SQL Injection', severity: 'critical', source: '203.0.113.42', time: '2026-05-28T16:45:00', status: 'Blocked' },
];

export const activityTimeline = [
  { id: 1, action: 'Firewall rule updated', user: 'Admin', time: '2026-05-30T10:00:00', icon: 'shield' },
  { id: 2, action: 'New user registered', user: 'System', time: '2026-05-30T09:30:00', icon: 'user' },
  { id: 3, action: 'Threat blocked automatically', user: 'AI Engine', time: '2026-05-30T09:15:00', icon: 'alert' },
  { id: 4, action: 'Security scan completed', user: 'System', time: '2026-05-30T08:00:00', icon: 'scan' },
  { id: 5, action: 'Password policy updated', user: 'Admin', time: '2026-05-29T17:00:00', icon: 'key' },
  { id: 6, action: 'Backup completed', user: 'System', time: '2026-05-29T03:00:00', icon: 'database' },
];
