import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';
import { getToken, clearTokens } from '../services/api';

const STORAGE_KEY_USER = '@stay_sphere_user';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  loginSuccess: (userData: User) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const token = await getToken();
      if (token) {
        setIsAuthenticated(true);
        const userData = await AsyncStorage.getItem(STORAGE_KEY_USER);
        if (userData) {
          setUser(JSON.parse(userData));
        }
      }
      setIsLoading(false);
    })();
  }, []);

  const loginSuccess = useCallback(async (userData: User) => {
    setUser(userData);
    setIsAuthenticated(true);
    await AsyncStorage.setItem(STORAGE_KEY_USER, JSON.stringify(userData));
  }, []);

  const logout = useCallback(async () => {
    await clearTokens();
    await AsyncStorage.removeItem(STORAGE_KEY_USER);
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, isLoading, loginSuccess, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
