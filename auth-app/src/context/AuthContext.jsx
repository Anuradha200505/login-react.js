import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { validateCredentials, addUser, findUserByEmail } from '../utils/storage';

const SESSION_KEY = 'auth_session';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const session = sessionStorage.getItem(SESSION_KEY);
      if (session) {
        setUser(JSON.parse(session));
      }
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((email, password) => {
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return { success: false, message: 'No account found with this email.' };
    }

    const user = validateCredentials(email, password);
    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }

    const sessionData = { name: user.name, email: user.email };
    setUser(sessionData);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
    return { success: true };
  }, []);

  const signup = useCallback((name, email, password) => {
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    addUser({ name, email, password });

    const sessionData = { name, email };
    setUser(sessionData);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem(SESSION_KEY);
  }, []);

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
