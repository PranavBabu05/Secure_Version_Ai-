import { motion } from 'framer-motion';
import { Radio, Brain, AlertTriangle } from 'lucide-react';
import ThreatCard from '../../components/ThreatCard';
import ActivityTable from '../../components/ActivityTable';
import { liveThreats, threatSeverityCounts, suspiciousActivities, aiThreatReports } from '../../data/threatData';
import { getSeverityBadgeClass } from '../../utils/helpers';
import { staggerContainer, fadeIn } from '../../animations/variants';

const severityConfig = [
  { level: 'low', label: 'Low', color: 'text-success', bg: 'from-success/20 to-success/5' },
  { level: 'medium', label: 'Medium', color: 'text-warning', bg: 'from-warning/20 to-warning/5' },
  { level: 'high', label: 'High', color: 'text-orange-400', bg: 'from-orange-500/20 to-orange-500/5' },
  { level: 'critical', label: 'Critical', color: 'text-danger', bg: 'from-danger/20 to-danger/5' },
];

const ThreatMonitoring = () => {
  const activityColumns = [
    { key: 'user', label: 'User' },
    { key: 'action', label: 'Action' },
    { key: 'ip', label: 'IP Address' },
    { key: 'device', label: 'Device' },
    { key: 'risk', label: 'Risk', render: (val) => <span className={getSeverityBadgeClass(val)}>{val}</span> },
  ];

  return (
    <div className="space-y-6">
      <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4" variants={staggerContainer} initial="initial" animate="animate">
        {severityConfig.map((s) => (
          <motion.div key={s.level} variants={fadeIn} className={`glass-card bg-gradient-to-br ${s.bg}`}>
            <p className="text-sm text-text-gray mb-1">{s.label} Threats</p>
            <p className={`text-3xl font-bold ${s.color}`}>{threatSeverityCounts[s.level]}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div className="glass-card lg:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-2 mb-4">
            <Radio size={20} className="text-danger animate-pulse" />
            <h3 className="text-lg font-semibold text-text-white">Live Threat Feed</h3>
            <span className="badge-critical ml-auto">LIVE</span>
          </div>
          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {liveThreats.map((threat, i) => (
              <ThreatCard key={threat.id} threat={threat} index={i} />
            ))}
          </div>
        </motion.div>

        <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center gap-2 mb-4">
            <Brain size={20} className="text-cyan" />
            <h3 className="text-lg font-semibold text-text-white">AI Threat Detection</h3>
          </div>
          <div className="space-y-4">
            {aiThreatReports.map((report) => (
              <div key={report.id} className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className={getSeverityBadgeClass(report.severity)}>{report.severity}</span>
                  <span className="text-xs text-cyan font-medium">{report.confidence}% confidence</span>
                </div>
                <h4 className="text-sm font-semibold text-text-white mb-1">{report.title}</h4>
                <p className="text-xs text-text-gray">{report.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div className="glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={20} className="text-warning" />
          <h3 className="text-lg font-semibold text-text-white">Suspicious Activity</h3>
        </div>
        <ActivityTable columns={activityColumns} data={suspiciousActivities} />
      </motion.div>
    </div>
  );
};

export default ThreatMonitoring;
