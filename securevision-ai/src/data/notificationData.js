export const notifications = [
  { id: 1, title: 'Critical: Brute Force Attack Detected', message: 'Multiple failed login attempts from IP 185.220.101.42', type: 'threat', priority: 'critical', read: false, time: '2026-05-30T10:28:00' },
  { id: 2, title: 'Login Alert: New Device Detected', message: 'Admin logged in from a new MacOS device in Beijing, CN', type: 'login', priority: 'high', read: false, time: '2026-05-30T09:50:00' },
  { id: 3, title: 'AI Warning: Anomaly Detected', message: 'Unusual outbound traffic pattern detected on Server-DB-01', type: 'ai', priority: 'high', read: false, time: '2026-05-30T09:30:00' },
  { id: 4, title: 'Security Alert: Firewall Updated', message: 'New firewall rules applied to block suspicious IP ranges', type: 'security', priority: 'medium', read: true, time: '2026-05-30T08:00:00' },
  { id: 5, title: 'Threat Blocked: SQL Injection', message: 'SQL injection attempt blocked from 203.0.113.42', type: 'threat', priority: 'critical', read: true, time: '2026-05-29T16:45:00' },
  { id: 6, title: 'Login Alert: Failed Attempt', message: '5 failed login attempts for guest@external.com', type: 'login', priority: 'medium', read: true, time: '2026-05-30T09:15:00' },
  { id: 7, title: 'AI Warning: Pattern Match', message: 'Coordinated attack pattern detected across 12 IP addresses', type: 'ai', priority: 'critical', read: false, time: '2026-05-30T10:00:00' },
  { id: 8, title: 'System: Backup Completed', message: 'Daily security backup completed successfully', type: 'security', priority: 'low', read: true, time: '2026-05-29T03:00:00' },
  { id: 9, title: 'Threat Alert: Port Scan', message: 'Port scanning activity detected from 45.33.32.156', type: 'threat', priority: 'high', read: false, time: '2026-05-30T10:25:00' },
  { id: 10, title: 'Compliance: Audit Scheduled', message: 'Quarterly security audit scheduled for June 15, 2026', type: 'security', priority: 'low', read: true, time: '2026-05-28T14:00:00' },
];

export const reports = [
  { id: 1, title: 'Monthly Security Report - May 2026', type: 'Security', date: '2026-05-28', status: 'Completed', size: '2.4 MB' },
  { id: 2, title: 'Threat Analysis Q1 2026', type: 'Threat', date: '2026-05-25', status: 'Completed', size: '5.1 MB' },
  { id: 3, title: 'Compliance Audit Report', type: 'Compliance', date: '2026-05-20', status: 'Completed', size: '3.8 MB' },
  { id: 4, title: 'User Activity Summary - May 2026', type: 'Activity', date: '2026-05-28', status: 'Completed', size: '1.2 MB' },
  { id: 5, title: 'Incident Response Report #IR-2026-042', type: 'Incident', date: '2026-05-29', status: 'In Progress', size: '—' },
  { id: 6, title: 'Penetration Test Results', type: 'Security', date: '2026-05-15', status: 'Completed', size: '8.7 MB' },
];
