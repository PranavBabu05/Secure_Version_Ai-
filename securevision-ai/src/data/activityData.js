export const loginHistory = [
  { id: 1, user: 'john.doe@corp.com', ip: '192.168.1.100', device: 'Windows 11 / Chrome 124', location: 'New York, US', status: 'Success', time: '2026-05-30T10:30:00' },
  { id: 2, user: 'admin@securevision.ai', ip: '10.0.0.1', device: 'MacOS / Safari 17', location: 'San Francisco, US', status: 'Success', time: '2026-05-30T10:15:00' },
  { id: 3, user: 'unknown', ip: '185.220.101.42', device: 'Linux / Unknown', location: 'Moscow, RU', status: 'Failed', time: '2026-05-30T10:10:00' },
  { id: 4, user: 'sarah.tech@corp.com', ip: '172.16.0.23', device: 'Ubuntu / Firefox 125', location: 'London, UK', status: 'Success', time: '2026-05-30T09:45:00' },
  { id: 5, user: 'mike.ops@corp.com', ip: '10.0.0.45', device: 'Windows 10 / Edge 124', location: 'Chicago, US', status: 'Success', time: '2026-05-30T09:30:00' },
  { id: 6, user: 'guest@external.com', ip: '198.51.100.22', device: 'Android / Chrome Mobile', location: 'São Paulo, BR', status: 'Failed', time: '2026-05-30T09:15:00' },
  { id: 7, user: 'john.doe@corp.com', ip: '192.168.1.100', device: 'Windows 11 / Chrome 124', location: 'New York, US', status: 'Success', time: '2026-05-30T08:00:00' },
  { id: 8, user: 'admin@securevision.ai', ip: '45.33.32.156', device: 'MacOS / Safari 17', location: 'Beijing, CN', status: 'Failed', time: '2026-05-29T22:30:00' },
  { id: 9, user: 'sarah.tech@corp.com', ip: '172.16.0.23', device: 'Ubuntu / Firefox 125', location: 'London, UK', status: 'Success', time: '2026-05-29T18:00:00' },
  { id: 10, user: 'unknown', ip: '203.0.113.42', device: 'Unknown / Bot', location: 'Unknown', status: 'Failed', time: '2026-05-29T16:45:00' },
  { id: 11, user: 'mike.ops@corp.com', ip: '10.0.0.45', device: 'Windows 10 / Edge 124', location: 'Chicago, US', status: 'Success', time: '2026-05-29T14:30:00' },
  { id: 12, user: 'john.doe@corp.com', ip: '192.168.1.100', device: 'iPhone / Safari Mobile', location: 'New York, US', status: 'Success', time: '2026-05-29T12:00:00' },
];

export const deviceTracking = [
  { id: 1, device: 'Windows 11 Desktop', browser: 'Chrome 124', os: 'Windows 11', lastActive: '2026-05-30T10:30:00', sessions: 3, trusted: true },
  { id: 2, device: 'MacBook Pro', browser: 'Safari 17', os: 'MacOS Sonoma', lastActive: '2026-05-30T10:15:00', sessions: 1, trusted: true },
  { id: 3, device: 'Ubuntu Workstation', browser: 'Firefox 125', os: 'Ubuntu 22.04', lastActive: '2026-05-30T09:45:00', sessions: 2, trusted: true },
  { id: 4, device: 'Unknown Device', browser: 'Unknown', os: 'Linux', lastActive: '2026-05-30T10:10:00', sessions: 1, trusted: false },
  { id: 5, device: 'Samsung Galaxy S24', browser: 'Chrome Mobile', os: 'Android 14', lastActive: '2026-05-29T12:00:00', sessions: 1, trusted: true },
];

export const sessionTracking = [
  { id: 1, user: 'john.doe@corp.com', sessionId: 'sess_a1b2c3d4', ip: '192.168.1.100', startTime: '2026-05-30T08:00:00', duration: '2h 30m', status: 'Active' },
  { id: 2, user: 'admin@securevision.ai', sessionId: 'sess_e5f6g7h8', ip: '10.0.0.1', startTime: '2026-05-30T10:15:00', duration: '15m', status: 'Active' },
  { id: 3, user: 'sarah.tech@corp.com', sessionId: 'sess_i9j0k1l2', ip: '172.16.0.23', startTime: '2026-05-30T09:45:00', duration: '45m', status: 'Active' },
  { id: 4, user: 'mike.ops@corp.com', sessionId: 'sess_m3n4o5p6', ip: '10.0.0.45', startTime: '2026-05-29T14:30:00', duration: '20h 0m', status: 'Expired' },
  { id: 5, user: 'guest@external.com', sessionId: 'sess_q7r8s9t0', ip: '198.51.100.22', startTime: '2026-05-30T09:15:00', duration: '0m', status: 'Terminated' },
];
