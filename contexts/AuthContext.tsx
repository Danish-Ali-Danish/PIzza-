
import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, Role, Permission, AuthContextType } from '../types';
import { mockUsers, mockRoles } from '../constants';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(mockUsers[0]); // Default to Admin
  const [roles, setRoles] = useState<Role[]>(mockRoles);

  const hasPermission = (permission: Permission): boolean => {
    if (!currentUser) return false;
    
    // Find the role object that matches the user's role name
    const userRole = roles.find(r => r.name === currentUser.role);

    if (userRole) {
      return userRole.permissions.includes(permission);
    }
    
    return false;
  };
  
  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser, roles, setRoles, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
