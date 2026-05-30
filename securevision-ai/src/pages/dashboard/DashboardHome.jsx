import { motion } from 'framer-motion';
import { Users, Shield, LogIn, Activity, Bell, Clock, ShieldAlert } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar,
} from 'recharts';
import DashboardCard from '../../components/DashboardCard';
import ActivityTable from '../../components/ActivityTable';
import { useCounter } from '../../hooks/useCounter';
import {
  kpiData, threatTrends, loginAnalytics, securityOverview,
  userActivity, recentAlerts, activityTimeline,
} from '../../data/dashboardData';
import { getSeverityBadgeClass, formatRelativeTime } from '../../utils/helpers';
import { staggerContainer, fadeIn } from '../../animations/variants';

const KpiCard = ({ title, end, icon, color, suffix = '' }) => {
  const count = useCounter(end);
  return <DashboardCard title={title} value={`${count.toLocaleString()}${suffix}`} icon={icon} color={color} />;
};

const DashboardHome = () => {
  const alertColumns = [
    { key: 'type', label: 'Alert Type' },
    { key: 'severity', label: 'Severity', render: (val) => <span className={getSeverityBadgeClass(val)}>{val}</span> },
    { key: 'source', label: 'Source' },
    { key: 'time', label: 'Time', render: (val) => formatRelativeTime(val) },
    { key: 'status', label: 'Status', render: (val) => (
      <span className={`text-xs font-medium ${val === 'Active' ? 'text-danger' : val === 'Resolved' ? 'text-success' : 'text-warning'}`}>{val}</span>
    )},
  ];

  const gaugeData = [{ name: 'Score', value: kpiData.threatScore, fill: '#3B82F6' }];

  return (
    <div className="space-y-6">
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" variants={staggerContainer} initial="initial" animate="animate">
        <motion.div variants={fadeIn}><KpiCard title="Active Users" end={kpiData.activeUsers} icon={Users} color="primary" /></motion.div>
        <motion.div variants={fadeIn}><KpiCard title="Threat Score" end={kpiData.threatScore} icon={Shield} color="cyan" suffix="/100" /></motion.div>
        <motion.div variants={fadeIn}><KpiCard title="Failed Logins" end={kpiData.failedLogins} icon={LogIn} color="danger" /></motion.div>
        <motion.div variants={fadeIn}><KpiCard title="Active Sessions" end={kpiData.activeSessions} icon={Activity} color="success" /></motion.div>
        <motion.div variants={fadeIn}><KpiCard title="Security Alerts" end={kpiData.securityAlerts} icon={Bell} color="warning" /></motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Threat Trends</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={threatTrends}>
              <defs>
                <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #ffffff20', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="threats" stroke="#3B82F6" fill="url(#threatGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="blocked" stroke="#06B6D4" fill="transparent" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Login Analytics</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={loginAnalytics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #ffffff20', borderRadius: '12px' }} />
              <Bar dataKey="successful" fill="#22C55E" radius={[4, 4, 0, 0]} />
              <Bar dataKey="failed" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div className="glass-card lg:col-span-1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Threat Score</h3>
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={200}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" barSize={12} data={gaugeData} startAngle={180} endAngle={0}>
                <RadialBar background={{ fill: '#ffffff10' }} dataKey="value" cornerRadius={10} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="-mt-16 text-center">
              <span className="text-4xl font-bold text-primary">{kpiData.threatScore}</span>
              <span className="text-text-gray text-sm">/100</span>
              <p className="text-xs text-warning mt-1">Moderate Risk</p>
            </div>
          </div>
        </motion.div>

        <motion.div className="glass-card lg:col-span-1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Security Overview</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={securityOverview} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                {securityOverview.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #ffffff20', borderRadius: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 justify-center mt-2">
            {securityOverview.map((item) => (
              <span key={item.name} className="flex items-center gap-1 text-xs text-text-gray">
                <span className="w-2 h-2 rounded-full" style={{ background: item.color }} /> {item.name}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div className="glass-card lg:col-span-1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">User Activity</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={userActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="hour" stroke="#94A3B8" fontSize={11} />
              <YAxis stroke="#94A3B8" fontSize={11} />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #ffffff20', borderRadius: '12px' }} />
              <Line type="monotone" dataKey="users" stroke="#06B6D4" strokeWidth={2} dot={{ fill: '#06B6D4', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div className="glass-card lg:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-white">Recent Alerts</h3>
            <ShieldAlert size={20} className="text-danger" />
          </div>
          <ActivityTable columns={alertColumns} data={recentAlerts.slice(0, 6)} />
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Activity Timeline</h3>
          <div className="space-y-4">
            {activityTimeline.map((item, i) => (
              <div key={item.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Clock size={14} className="text-primary" />
                  </div>
                  {i < activityTimeline.length - 1 && <div className="w-px h-full bg-white/10 mt-1" />}
                </div>
                <div className="pb-4">
                  <p className="text-sm font-medium text-text-white">{item.action}</p>
                  <p className="text-xs text-text-gray">{item.user} · {formatRelativeTime(item.time)}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardHome;
