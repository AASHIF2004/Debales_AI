import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Project } from './types';
import { mockUsers, mockProjects } from './mock-data';

interface AuthContextType {
  user: User | null;
  currentProject: Project | null;
  login: (userId: string) => void;
  logout: () => void;
  selectProject: (projectId: string) => void;
  isAdmin: boolean;
  canAccessProject: (projectId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);

  const login = (userId: string) => {
    const found = mockUsers.find(u => u.id === userId);
    if (found) {
      setUser(found);
      const firstProject = mockProjects.find(p => found.projectIds.includes(p.id));
      if (firstProject) setCurrentProject(firstProject);
    }
  };

  const logout = () => {
    setUser(null);
    setCurrentProject(null);
  };

  const selectProject = (projectId: string) => {
    if (!user || !user.projectIds.includes(projectId)) return;
    const project = mockProjects.find(p => p.id === projectId);
    if (project) setCurrentProject(project);
  };

  const isAdmin = user?.role === 'admin';
  const canAccessProject = (projectId: string) => !!user && user.projectIds.includes(projectId);

  return (
    <AuthContext.Provider value={{ user, currentProject, login, logout, selectProject, isAdmin, canAccessProject }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
