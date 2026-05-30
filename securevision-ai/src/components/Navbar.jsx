import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Bell, ChevronDown, LogOut, User, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ onMenuToggle, title = 'Dashboard' }) => {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10">
      <div className="flex items-center justify-between px-4 lg:px-6 h-16">
        <div className="flex items-center gap-4">
          <button onClick={onMenuToggle} className="lg:hidden p-2 rounded-xl hover:bg-white/10 text-text-gray">
            <Menu size={22} />
          </button>
          <h2 className="text-lg font-semibold text-text-white hidden sm:block">{title}</h2>
        </div>

        <div className="flex items-center gap-3">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search..."
            className="hidden md:block w-64"
          />
          <ThemeToggle />

          <button
            onClick={() => navigate('/dashboard/notifications')}
            className="relative p-2.5 rounded-xl glass hover:bg-white/10 transition-colors"
          >
            <Bell size={18} className="text-text-gray" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger rounded-full text-[10px] font-bold flex items-center justify-center text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/10 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan flex items-center justify-center text-xs font-bold text-white">
                {user?.avatar || 'U'}
              </div>
              <span className="hidden sm:block text-sm font-medium text-text-white">{user?.name || 'User'}</span>
              <ChevronDown size={16} className="text-text-gray hidden sm:block" />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-56 glass-card !p-2 z-50"
                  >
                    <div className="px-3 py-2 border-b border-white/10 mb-2">
                      <p className="text-sm font-medium text-text-white">{user?.name}</p>
                      <p className="text-xs text-text-gray">{user?.email}</p>
                    </div>
                    <button onClick={() => { navigate('/dashboard/profile'); setDropdownOpen(false); }} className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-text-gray hover:text-text-white hover:bg-white/5 transition-colors">
                      <User size={16} /> Profile
                    </button>
                    <button onClick={() => { navigate('/dashboard/settings'); setDropdownOpen(false); }} className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-text-gray hover:text-text-white hover:bg-white/5 transition-colors">
                      <Settings size={16} /> Settings
                    </button>
                    <button onClick={handleLogout} className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-danger hover:bg-danger/10 transition-colors">
                      <LogOut size={16} /> Logout
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
