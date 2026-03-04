import { useState, useEffect, useCallback } from 'react';
import { User, AuthState } from '@/types';
import { useLocalStorage } from './useLocalStorage';

interface StoredUser extends User {
  password: string;
}

export function useAuth() {
  const [users, setUsers] = useLocalStorage<StoredUser[]>('wealth_users', []);
  const [authState, setAuthState] = useLocalStorage<AuthState>('wealth_auth', {
    user: null,
    isAuthenticated: false,
  });
// Debug: log hook initialization (helpful in dev)
// eslint-disable-next-line no-console
// eslint-disable-next-line no-console
console.log("useAuth initialized. current users:", users);

const register = useCallback(
  (email: string, password: string, name: string): { success: boolean; error?: string } => {
    // eslint-disable-next-line no-console
    console.log('register called with', { email, name });

    const existingUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return { success: false, error: 'User already exists with this email' };
    }

    const newUser: StoredUser = {
      id: Date.now().toString(),
      email: email.toLowerCase(),
      password,
      name,
    };

    // eslint-disable-next-line no-console
    console.log('creating new user', newUser);

    setUsers((prevUsers) => {
      // eslint-disable-next-line no-console
      console.log('current users in setter', prevUsers);
      return [...prevUsers, newUser];
    });

    const { password: _, ...userWithoutPassword } = newUser;
    setAuthState({ user: userWithoutPassword, isAuthenticated: true });

    return { success: true };
  },
  [users, setUsers, setAuthState]
);
  const login = useCallback((email: string, password: string): { success: boolean; error?: string } => {
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      return { success: false, error: 'Invalid email or password' };
    }

    const { password: _, ...userWithoutPassword } = user;
    setAuthState({ user: userWithoutPassword, isAuthenticated: true });
    
    return { success: true };
  }, [users, setAuthState]);

  const logout = useCallback(() => {
    setAuthState({ user: null, isAuthenticated: false });
  }, [setAuthState]);

  return {
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
    register,
    login,
    logout,
  };
}
