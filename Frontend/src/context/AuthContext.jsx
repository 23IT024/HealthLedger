import { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USERS } from '../mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load — auto-login with mock patient user for standalone demo
  useEffect(() => {
    // Simulate auto-login with mock data
    setTimeout(() => {
      const mockUser = MOCK_USERS.patient;
      localStorage.setItem('hv_token', 'mock_token_12345');
      localStorage.setItem('hv_user', JSON.stringify(mockUser));
      setUser(mockUser);
      setLoading(false);
    }, 500);
  }, []);

  const login = async (email, password) => {
    // Mock login - works with any credentials
    let mockUser = null;
    
    if (email.includes('doctor')) {
      mockUser = MOCK_USERS.doctor;
    } else if (email.includes('admin')) {
      mockUser = MOCK_USERS.admin;
    } else {
      mockUser = MOCK_USERS.patient;
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    localStorage.setItem('hv_token', 'mock_token_12345');
    localStorage.setItem('hv_user', JSON.stringify(mockUser));
    setUser(mockUser);

    return { success: true, data: { user: mockUser, token: 'mock_token_12345' } };
  };

  const register = async (data) => {
    // Mock registration - create new mock user
    const newUser = {
      id: `user_${Date.now()}`,
      name: data.name || 'New User',
      email: data.email,
      password: data.password,
      role: data.role || 'patient',
      phone: data.phone || '+1-555-0000',
      lastUpdated: new Date().toISOString(),
    };

    await new Promise(resolve => setTimeout(resolve, 800));

    localStorage.setItem('hv_token', 'mock_token_12345');
    localStorage.setItem('hv_user', JSON.stringify(newUser));
    setUser(newUser);

    return { success: true, data: { user: newUser, token: 'mock_token_12345' } };
  };

  const logout = () => {
    localStorage.removeItem('hv_token');
    localStorage.removeItem('hv_user');
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('hv_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}