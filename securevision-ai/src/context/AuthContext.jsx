import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('sv_user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const mockUser = {
      id: 1,
      name: 'Alex Morgan',
      email,
      role: 'Security Admin',
      avatar: 'AM',
      department: 'Cybersecurity',
      joinDate: '2024-03-15',
    };
    setUser(mockUser);
    localStorage.setItem('sv_user', JSON.stringify(mockUser));
    localStorage.setItem('sv_token', 'mock_jwt_token_' + Date.now());
    return Promise.resolve(mockUser);
  };

  const register = (name, email, password) => {
    const mockUser = { id: Date.now(), name, email, role: 'User', avatar: name.split(' ').map(n => n[0]).join('').toUpperCase(), department: 'General', joinDate: new Date().toISOString().split('T')[0] };
    setUser(mockUser);
    localStorage.setItem('sv_user', JSON.stringify(mockUser));
    localStorage.setItem('sv_token', 'mock_jwt_token_' + Date.now());
    return Promise.resolve(mockUser);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sv_user');
    localStorage.removeItem('sv_token');
  };

  const isAuthenticated = () => !!user;

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
