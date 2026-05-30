import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Bell, Shield, Palette, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import AlertBanner from '../../components/AlertBanner';
import ThemeToggle from '../../components/ThemeToggle';

const Settings = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    name: user?.name || '',
    email: user?.email || '',
    twoFactor: true,
    emailAlerts: true,
    pushAlerts: true,
    threatAlerts: true,
    loginAlerts: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'theme', label: 'Theme', icon: Palette },
  ];

  const [activeSection, setActiveSection] = useState('profile');

  return (
    <div className="space-y-6">
      {saved && <AlertBanner type="success" message="Settings saved successfully!" visible={saved} />}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeSection === s.id ? 'bg-primary/20 text-primary border border-primary/30' : 'text-text-gray hover:text-text-white hover:bg-white/5'
              }`}
            >
              <s.icon size={18} /> {s.label}
            </button>
          ))}
        </div>

        <motion.div className="lg:col-span-3 glass-card" key={activeSection} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
          {activeSection === 'profile' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-white mb-4">Profile Settings</h3>
              <div>
                <label className="text-sm text-text-gray mb-1.5 block">Full Name</label>
                <input value={settings.name} onChange={(e) => setSettings({ ...settings, name: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="text-sm text-text-gray mb-1.5 block">Email</label>
                <input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="text-sm text-text-gray mb-1.5 block">Department</label>
                <input value={user?.department || ''} className="input-field" readOnly />
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-white mb-4">Security Settings</h3>
              <div>
                <label className="text-sm text-text-gray mb-1.5 block">Current Password</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} className="input-field pr-10" placeholder="Enter current password" />
                  <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-gray">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm text-text-gray mb-1.5 block">New Password</label>
                <input type="password" className="input-field" placeholder="Enter new password" />
              </div>
              <div>
                <label className="text-sm text-text-gray mb-1.5 block">Confirm New Password</label>
                <input type="password" className="input-field" placeholder="Confirm new password" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <Shield size={20} className="text-primary" />
                  <div>
                    <p className="text-sm font-medium text-text-white">Two-Factor Authentication</p>
                    <p className="text-xs text-text-gray">Add an extra layer of security</p>
                  </div>
                </div>
                <button
                  onClick={() => setSettings({ ...settings, twoFactor: !settings.twoFactor })}
                  className={`w-12 h-6 rounded-full transition-colors relative ${settings.twoFactor ? 'bg-primary' : 'bg-white/20'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${settings.twoFactor ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-white mb-4">Notification Preferences</h3>
              {[
                { key: 'emailAlerts', label: 'Email Alerts', desc: 'Receive alerts via email' },
                { key: 'pushAlerts', label: 'Push Notifications', desc: 'Browser push notifications' },
                { key: 'threatAlerts', label: 'Threat Alerts', desc: 'Critical threat notifications' },
                { key: 'loginAlerts', label: 'Login Alerts', desc: 'New login attempt alerts' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <p className="text-sm font-medium text-text-white">{item.label}</p>
                    <p className="text-xs text-text-gray">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setSettings({ ...settings, [item.key]: !settings[item.key] })}
                    className={`w-12 h-6 rounded-full transition-colors relative ${settings[item.key] ? 'bg-primary' : 'bg-white/20'}`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${settings[item.key] ? 'translate-x-6' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'theme' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-white mb-4">Theme Settings</h3>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <p className="text-sm font-medium text-text-white">Current Theme</p>
                  <p className="text-xs text-text-gray capitalize">{theme} mode</p>
                </div>
                <ThemeToggle />
              </div>
              <p className="text-xs text-text-gray">Toggle between dark and light themes for the dashboard interface.</p>
            </div>
          )}

          <button onClick={handleSave} className="btn-primary mt-6">Save Changes</button>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
