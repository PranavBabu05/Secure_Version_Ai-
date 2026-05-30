import { motion } from 'framer-motion';
import { AlertTriangle, Shield, Skull, Info } from 'lucide-react';
import { getSeverityBadgeClass, formatRelativeTime } from '../utils/helpers';

const severityIcons = {
  low: Info,
  medium: Shield,
  high: AlertTriangle,
  critical: Skull,
};

const ThreatCard = ({ threat, index = 0 }) => {
  const Icon = severityIcons[threat.severity?.toLowerCase()] || Info;

  return (
    <motion.div
      className="glass-card !p-4 flex items-center gap-4"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className={`p-2.5 rounded-lg ${getSeverityBadgeClass(threat.severity)}`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="text-sm font-semibold text-text-white truncate">{threat.name || threat.type}</h4>
          <span className={getSeverityBadgeClass(threat.severity)}>{threat.severity}</span>
        </div>
        <p className="text-xs text-text-gray">
          {threat.ip || threat.source} · {threat.location || threat.status}
        </p>
      </div>
      <span className="text-xs text-text-gray whitespace-nowrap">{formatRelativeTime(threat.time)}</span>
    </motion.div>
  );
};

export default ThreatCard;
