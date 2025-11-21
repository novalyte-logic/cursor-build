import React, { createContext, useState, useContext } from 'react';
import type { UserRole } from './authTypes';

export interface AuthContextType {
  user: { name: string } | null;
  role: UserRole;
  login: (role: "patient" | "clinic" | "vendor" | "admin") => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [role, setRole] = useState<UserRole>(null);

  const login = (selectedRole: "patient" | "clinic" | "vendor" | "admin") => {
    setUser({ name: `Test ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}` });
    setRole(selectedRole);
  };

  const logout = () => {
    setUser(null);
    setRole(null);
  };

  const value = { user, role, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};