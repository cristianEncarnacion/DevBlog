"use client"
// AuthContext.tsx
import { IUser } from '@/interface/IUser';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type AuthContextType = {
  token: string | null;
  setToken: (token: string | null) => void;
  user: IUser | null;
  setUser: (user: IUser | null) => void;
  isAuthenticated: boolean;
  logout: () => void;
  getTokenFromCookie: () => string | null;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type Props = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<IUser | null>(null);

  // Función para obtener token desde cookies (solo cliente)
  const getTokenFromCookie = (): string | null => {
    if (typeof window !== 'undefined') {
      const tokenCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('token='))
        ?.split('=')[1];
      return tokenCookie || null;
    }
    return null;
  };

  // Inicializar desde localStorage y cookies en el cliente
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('token');
      const cookieToken = getTokenFromCookie();
      const storedUser = localStorage.getItem('user');
      
      // Priorizar token de cookie sobre localStorage
      const finalToken = cookieToken || storedToken;
      
      if (finalToken) {
        setToken(finalToken);
        // Sincronizar localStorage con cookie
        if (cookieToken && !storedToken) {
          localStorage.setItem('token', cookieToken);
        }
      }
      
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, []);

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ 
      token, 
      setToken, 
      user, 
      setUser, 
      isAuthenticated, 
      logout,
      getTokenFromCookie
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};