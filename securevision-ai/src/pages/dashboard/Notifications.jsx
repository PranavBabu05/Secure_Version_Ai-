import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCheck } from 'lucide-react';
import NotificationCard from '../../components/NotificationCard';
import { useNotifications } from '../../context/NotificationContext';

const Notifications = () => {
  const { notifications, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const [filter, setFilter] = useState('all');

  const filtered = notifications.filter((n) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !n.read;
    return n.type === filter;
  });

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'unread', label: 'Unread' },
    { id: 'threat', label: 'Threats' },
    { id: 'login', label: 'Login' },
    { id: 'ai', label: 'AI Warnings' },
    { id: 'security', label: 'Security' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === f.id ? 'bg-primary/20 text-primary border border-primary/30' : 'glass text-text-gray hover:text-text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button onClick={markAllAsRead} className="btn-secondary !py-2 !px-4 text-sm flex items-center gap-2">
          <CheckCheck size={16} /> Mark all read
        </button>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="glass-card text-center py-12 text-text-gray">No notifications found</div>
        ) : (
          filtered.map((notification, i) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkRead={markAsRead}
              onDelete={deleteNotification}
              index={i}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
