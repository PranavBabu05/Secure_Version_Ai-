import { motion } from 'framer-motion';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { userAnalytics, securityAnalytics, loginPatterns, trafficInsights, threatReports } from '../../data/analyticsData';
import { fadeIn } from '../../animations/variants';

const Analytics = () => {
  const tooltipStyle = { background: '#111827', border: '1px solid #ffffff20', borderRadius: '12px' };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div className="glass-card" variants={fadeIn} initial="initial" animate="animate">
          <h3 className="text-lg font-semibold text-text-white mb-4">User Analytics</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={userAnalytics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Area type="monotone" dataKey="newUsers" stroke="#3B82F6" fill="#3B82F640" strokeWidth={2} />
              <Area type="monotone" dataKey="activeUsers" stroke="#06B6D4" fill="#06B6D420" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Security Analytics</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={securityAnalytics}>
              <PolarGrid stroke="#ffffff20" />
              <PolarAngleAxis dataKey="category" stroke="#94A3B8" fontSize={11} />
              <Radar name="Score" dataKey="score" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} strokeWidth={2} />
              <Tooltip contentStyle={tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Login Patterns</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={loginPatterns}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="time" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="logins" stroke="#22C55E" strokeWidth={2} dot={{ fill: '#22C55E', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Traffic Insights (GB)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={trafficInsights}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Bar dataKey="inbound" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="outbound" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="blocked" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h3 className="text-lg font-semibold text-text-white mb-4">Threat Reports Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {threatReports.map((report) => (
            <div key={report.type} className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
              <p className="text-2xl font-bold text-text-white">{report.count}</p>
              <p className="text-xs text-text-gray mt-1">{report.type}</p>
              <p className={`text-xs font-medium mt-1 ${report.trend.startsWith('+') ? 'text-danger' : 'text-success'}`}>{report.trend}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
