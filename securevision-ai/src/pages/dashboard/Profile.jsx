import { motion } from 'framer-motion';
import { Shield, LogIn, Monitor, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { sessionTracking } from '../../data/activityData';
import { loginAnalytics } from '../../data/dashboardData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Profile = () => {
  const { user } = useAuth();
  const securityScore = 87;

  return (
    <div className="space-y-6">
      <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-cyan flex items-center justify-center text-3xl font-bold text-white">
            {user?.avatar || 'U'}
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-2xl font-bold text-text-white">{user?.name || 'User'}</h2>
            <p className="text-text-gray">{user?.email}</p>
            <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
              <span className="badge bg-primary/20 text-primary">{user?.role}</span>
              <span className="badge bg-white/10 text-text-gray">{user?.department}</span>
            </div>
          </div>
          <div className="text-center">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="35" fill="none" stroke="#ffffff10" strokeWidth="6" />
                <circle cx="40" cy="40" r="35" fill="none" stroke="#22C55E" strokeWidth="6" strokeDasharray={`${securityScore * 2.2} 220`} strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-success">{securityScore}</span>
            </div>
            <p className="text-xs text-text-gray mt-1">Security Score</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Member Since', value: user?.joinDate || 'N/A', icon: Calendar },
          { label: 'Total Logins', value: '1,247', icon: LogIn },
          { label: 'Active Devices', value: '3', icon: Monitor },
        ].map((stat) => (
          <motion.div key={stat.label} className="glass-card !p-4 flex items-center gap-4" whileHover={{ scale: 1.02 }}>
            <div className="p-2.5 rounded-xl bg-primary/20"><stat.icon size={20} className="text-primary" /></div>
            <div>
              <p className="text-xs text-text-gray">{stat.label}</p>
              <p className="text-lg font-bold text-text-white">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="text-lg font-semibold text-text-white mb-4">Login Statistics</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={loginAnalytics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #ffffff20', borderRadius: '12px' }} />
              <Bar dataKey="successful" fill="#22C55E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="flex items-center gap-2 mb-4">
            <Shield size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-text-white">Recent Sessions</h3>
          </div>
          <div className="space-y-3">
            {sessionTracking.slice(0, 4).map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <div>
                  <p className="text-sm font-medium text-text-white">{session.sessionId}</p>
                  <p className="text-xs text-text-gray">{session.ip} · {session.duration}</p>
                </div>
                <span className={`text-xs font-medium ${session.status === 'Active' ? 'text-success' : 'text-text-gray'}`}>{session.status}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h3 className="text-lg font-semibold text-text-white mb-4">Activity Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Threats Reviewed', value: 24 },
            { label: 'Reports Generated', value: 8 },
            { label: 'Alerts Resolved', value: 156 },
            { label: 'Settings Changed', value: 12 },
          ].map((item) => (
            <div key={item.label} className="text-center p-4 rounded-xl bg-white/5">
              <p className="text-2xl font-bold text-primary">{item.value}</p>
              <p className="text-xs text-text-gray mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
