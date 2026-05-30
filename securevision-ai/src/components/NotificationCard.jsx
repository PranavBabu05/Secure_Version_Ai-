import { motion } from 'framer-motion';
import { Bell, Shield, LogIn, Brain, X } from 'lucide-react';
import { formatRelativeTime, getSeverityBadgeClass } from '../utils/helpers';

const typeIcons = {
  threat: Shield,
  login: LogIn,
  ai: Brain,
  security: Bell,
};

const NotificationCard = ({ notification, onMarkRead, onDelete, index = 0 }) => {
  const Icon = typeIcons[notification.type] || Bell;

  return (
    <motion.div
      className={`glass-card !p-4 flex items-start gap-4 ${!notification.read ? 'border-primary/30 bg-primary/5' : ''}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      layout
    >
      <div className={`p-2 rounded-lg ${getSeverityBadgeClass(notification.priority)}`}>
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="text-sm font-semibold text-text-white">{notification.title}</h4>
          {!notification.read && <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
        </div>
        <p className="text-xs text-text-gray mb-2">{notification.message}</p>
        <div className="flex items-center gap-3">
          <span className={getSeverityBadgeClass(notification.priority)}>{notification.priority}</span>
          <span className="text-xs text-text-gray">{formatRelativeTime(notification.time)}</span>
        </div>
      </div>
      <div className="flex gap-1">
        {!notification.read && (
          <button onClick={() => onMarkRead?.(notification.id)} className="p-1.5 rounded-lg hover:bg-white/10 text-text-gray hover:text-primary transition-colors text-xs">
            Mark read
          </button>
        )}
        <button onClick={() => onDelete?.(notification.id)} className="p-1.5 rounded-lg hover:bg-white/10 text-text-gray hover:text-danger transition-colors">
          <X size={14} />
        </button>
      </div>
    </motion.div>
  );
};

export default NotificationCard;
