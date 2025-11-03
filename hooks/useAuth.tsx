import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const AUTH_KEY = '@isLoggedIn';
const EMAIL_KEY = '@userEmail';
const PASSWORD_KEY = '@userPassword';

interface AuthContextType {
  isLoggedIn: boolean | null;
  isLoading: boolean;
  email: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const [authValue, emailValue] = await Promise.all([
        AsyncStorage.getItem(AUTH_KEY),
        AsyncStorage.getItem(EMAIL_KEY),
      ]);
      setIsLoggedIn(authValue === 'true');
      setEmail(emailValue);
    } catch (error) {
      console.error('Error reading login status:', error);
      setIsLoggedIn(false);
      setEmail(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (userEmail: string, password: string) => {
    try {
      await Promise.all([
        AsyncStorage.setItem(AUTH_KEY, 'true'),
        AsyncStorage.setItem(EMAIL_KEY, userEmail),
        AsyncStorage.setItem(PASSWORD_KEY, password),
      ]);
      setIsLoggedIn(true);
      setEmail(userEmail);
    } catch (error) {
      console.error('Error saving login status:', error);
    }
  };

  const logout = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem(AUTH_KEY, 'false'),
        AsyncStorage.removeItem(EMAIL_KEY),
        AsyncStorage.removeItem(PASSWORD_KEY),
      ]);
      setIsLoggedIn(false);
      setEmail(null);
    } catch (error) {
      console.error('Error saving logout status:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, isLoading, email, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
