import { motion } from 'framer-motion';
import { cn } from '../utils/helpers';

const DashboardCard = ({ title, value, icon: Icon, change, changeType = 'up', color = 'primary', loading = false }) => {
  const colorClasses = {
    primary: 'from-primary/20 to-primary/5 text-primary',
    cyan: 'from-cyan/20 to-cyan/5 text-cyan',
    success: 'from-success/20 to-success/5 text-success',
    warning: 'from-warning/20 to-warning/5 text-warning',
    danger: 'from-danger/20 to-danger/5 text-danger',
  };

  if (loading) {
    return (
      <div className="glass-card animate-pulse">
        <div className="h-4 bg-white/10 rounded w-1/2 mb-4" />
        <div className="h-8 bg-white/10 rounded w-1/3 mb-2" />
        <div className="h-3 bg-white/10 rounded w-1/4" />
      </div>
    );
  }

  return (
    <motion.div
      className="glass-card group cursor-default"
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-text-gray text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-text-white">{value}</h3>
          {change && (
            <p className={cn('text-xs mt-2 font-medium', changeType === 'up' ? 'text-success' : 'text-danger')}>
              {changeType === 'up' ? '↑' : '↓'} {change}
            </p>
          )}
        </div>
        <div className={cn('p-3 rounded-xl bg-gradient-to-br', colorClasses[color])}>
          {Icon && <Icon size={24} />}
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardCard;
