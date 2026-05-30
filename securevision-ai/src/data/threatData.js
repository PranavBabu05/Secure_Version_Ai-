export const liveThreats = [
  { id: 1, name: 'Brute Force - SSH Port 22', severity: 'critical', ip: '185.220.101.42', location: 'Russia', time: '2026-05-30T10:28:00', status: 'Active' },
  { id: 2, name: 'Port Scan Detected', severity: 'high', ip: '45.33.32.156', location: 'China', time: '2026-05-30T10:25:00', status: 'Monitoring' },
  { id: 3, name: 'Suspicious API Calls', severity: 'medium', ip: '10.0.0.45', location: 'Internal', time: '2026-05-30T10:20:00', status: 'Investigating' },
  { id: 4, name: 'Ransomware Signature', severity: 'critical', ip: 'Server-WEB-03', location: 'US-East', time: '2026-05-30T10:15:00', status: 'Quarantined' },
  { id: 5, name: 'Credential Stuffing', severity: 'high', ip: '198.51.100.78', location: 'Brazil', time: '2026-05-30T10:10:00', status: 'Blocked' },
  { id: 6, name: 'DNS Tunneling', severity: 'medium', ip: '172.16.0.99', location: 'Internal', time: '2026-05-30T10:05:00', status: 'Active' },
  { id: 7, name: 'Zero-Day Exploit Attempt', severity: 'critical', ip: '203.0.113.55', location: 'North Korea', time: '2026-05-30T10:00:00', status: 'Blocked' },
  { id: 8, name: 'Anomalous Data Transfer', severity: 'high', ip: 'User-7834', location: 'Remote', time: '2026-05-30T09:55:00', status: 'Investigating' },
];

export const threatSeverityCounts = {
  low: 24,
  medium: 18,
  high: 12,
  critical: 7,
};

export const suspiciousActivities = [
  { id: 1, user: 'john.doe@corp.com', action: 'Multiple failed login attempts', ip: '192.168.1.100', device: 'Windows 11', time: '2026-05-30T10:22:00', risk: 'high' },
  { id: 2, user: 'admin@securevision.ai', action: 'Login from new location', ip: '45.33.32.156', device: 'MacOS', time: '2026-05-30T09:50:00', risk: 'medium' },
  { id: 3, user: 'sarah.tech@corp.com', action: 'Bulk file download', ip: '10.0.0.23', device: 'Linux', time: '2026-05-30T09:30:00', risk: 'high' },
  { id: 4, user: 'unknown', action: 'API key brute force', ip: '185.220.101.42', device: 'Unknown', time: '2026-05-30T09:15:00', risk: 'critical' },
  { id: 5, user: 'mike.ops@corp.com', action: 'Privilege escalation attempt', ip: '172.16.0.45', device: 'Windows 10', time: '2026-05-30T08:45:00', risk: 'critical' },
  { id: 6, user: 'guest@external.com', action: 'Unauthorized resource access', ip: '198.51.100.22', device: 'Android', time: '2026-05-30T08:20:00', risk: 'medium' },
];

export const aiThreatReports = [
  { id: 1, title: 'Anomaly Detection: Unusual Traffic Pattern', confidence: 94, severity: 'high', description: 'AI detected 340% increase in outbound traffic from Server-DB-01' },
  { id: 2, title: 'Behavioral Analysis: Insider Threat Risk', confidence: 87, severity: 'medium', description: 'User account showing atypical access patterns during off-hours' },
  { id: 3, title: 'Pattern Recognition: Coordinated Attack', confidence: 96, severity: 'critical', description: 'Multiple IPs attempting synchronized brute force attacks' },
  { id: 4, title: 'ML Classification: Zero-Day Variant', confidence: 78, severity: 'high', description: 'Unknown malware signature detected matching 78% of known ransomware patterns' },
];
