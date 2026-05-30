import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Monitor, Globe, Clock } from 'lucide-react';
import SearchBar from '../../components/SearchBar';
import ActivityTable from '../../components/ActivityTable';
import Pagination from '../../components/Pagination';
import { usePagination, useDebounce } from '../../hooks/useCounter';
import { loginHistory, deviceTracking, sessionTracking } from '../../data/activityData';
import { formatDate, exportToCSV } from '../../utils/helpers';

const ActivityLogs = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('login');
  const debouncedSearch = useDebounce(search);

  const filteredLogins = loginHistory.filter((item) => {
    const matchesSearch = Object.values(item).some((v) =>
      String(v).toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    const matchesFilter = filter === 'all' || item.status.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });

  const { currentPage, totalPages, paginatedData, goToPage } = usePagination(filteredLogins, 8);

  const loginColumns = [
    { key: 'user', label: 'User' },
    { key: 'ip', label: 'IP Address' },
    { key: 'device', label: 'Device / Browser' },
    { key: 'location', label: 'Location' },
    { key: 'status', label: 'Status', render: (val) => (
      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${val === 'Success' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>{val}</span>
    )},
    { key: 'time', label: 'Time', render: (val) => formatDate(val) },
  ];

  const deviceColumns = [
    { key: 'device', label: 'Device' },
    { key: 'browser', label: 'Browser' },
    { key: 'os', label: 'OS' },
    { key: 'sessions', label: 'Sessions' },
    { key: 'trusted', label: 'Trusted', render: (val) => (
      <span className={`text-xs font-medium ${val ? 'text-success' : 'text-danger'}`}>{val ? 'Yes' : 'No'}</span>
    )},
    { key: 'lastActive', label: 'Last Active', render: (val) => formatDate(val) },
  ];

  const sessionColumns = [
    { key: 'user', label: 'User' },
    { key: 'sessionId', label: 'Session ID' },
    { key: 'ip', label: 'IP' },
    { key: 'duration', label: 'Duration' },
    { key: 'status', label: 'Status', render: (val) => (
      <span className={`text-xs font-medium ${val === 'Active' ? 'text-success' : val === 'Expired' ? 'text-text-gray' : 'text-danger'}`}>{val}</span>
    )},
  ];

  const tabs = [
    { id: 'login', label: 'Login History', icon: Globe },
    { id: 'devices', label: 'Device Tracking', icon: Monitor },
    { id: 'sessions', label: 'Session Tracking', icon: Clock },
  ];

  const handleExport = () => {
    exportToCSV(filteredLogins, 'activity_logs.csv');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeTab === tab.id ? 'bg-primary/20 text-primary border border-primary/30' : 'glass text-text-gray hover:text-text-white'
              }`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>
        <button onClick={handleExport} className="btn-secondary !py-2 !px-4 text-sm flex items-center gap-2">
          <Download size={16} /> Export
        </button>
      </div>

      {activeTab === 'login' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <SearchBar value={search} onChange={setSearch} placeholder="Search logs..." className="flex-1" />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field !w-auto text-sm">
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="failed">Failed</option>
            </select>
          </div>
          <div className="glass-card !p-0 overflow-hidden">
            <ActivityTable columns={loginColumns} data={paginatedData} />
          </div>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
        </motion.div>
      )}

      {activeTab === 'devices' && (
        <motion.div className="glass-card !p-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <ActivityTable columns={deviceColumns} data={deviceTracking} />
        </motion.div>
      )}

      {activeTab === 'sessions' && (
        <motion.div className="glass-card !p-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <ActivityTable columns={sessionColumns} data={sessionTracking} />
        </motion.div>
      )}
    </div>
  );
};

export default ActivityLogs;
