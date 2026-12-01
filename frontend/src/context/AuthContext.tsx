import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api';
import { CatalogosPie, UsuarioAuth } from '../types';

interface AuthContextValue {
  user: UsuarioAuth | null;
  catalogos: CatalogosPie | null;
  selectedSedeId: number | '';
  setSelectedSedeId: (id: number | '') => void;
  loading: boolean;
  login: (rut: string, password: string) => Promise<void>;
  refreshUser: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const INACTIVITY_MS = 30 * 60 * 1000; // 30 minutos de inactividad

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UsuarioAuth | null>(() => {
    const raw = localStorage.getItem('pie_cmds_user');
    return raw ? (JSON.parse(raw) as UsuarioAuth) : null;
  });
  const [catalogos, setCatalogos] = useState<CatalogosPie | null>(null);
  const [selectedSedeId, setSelectedSedeId] = useState<number | ''>('');
  const [loading, setLoading] = useState(true);

  const logout = () => {
    localStorage.removeItem('pie_cmds_token');
    localStorage.removeItem('pie_cmds_user');
    setUser(null);
    setCatalogos(null);
  };

  const fetchSession = async () => {
    const token = localStorage.getItem('pie_cmds_token');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const [meRes, catRes] = await Promise.all([api.get<UsuarioAuth>('/auth/me'), api.get<CatalogosPie>('/auth/catalogos')]);
      setUser(meRes.data);
      localStorage.setItem('pie_cmds_user', JSON.stringify(meRes.data));
      setCatalogos(catRes.data);
      if (!meRes.data.accesoTodosEstablecimientos && meRes.data.establecimientos.length === 1) {
        setSelectedSedeId(meRes.data.establecimientos[0].id);
      }
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSession();
  }, []);

  // Cierre automático tras 30 minutos de inactividad (protección en PCs compartidos de colegios)
  useEffect(() => {
    if (!user) return;
    let timer = window.setTimeout(() => {
      logout();
      window.location.href = '/login?reason=inactivity';
    }, INACTIVITY_MS);

    const resetTimer = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        logout();
        window.location.href = '/login?reason=inactivity';
      }, INACTIVITY_MS);
    };

    const events = ['mousemove', 'keydown', 'click', 'scroll'];
    events.forEach((ev) => window.addEventListener(ev, resetTimer, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
    };
  }, [user]);

  const login = async (rut: string, password: string) => {
    const { data } = await api.post<{ token: string; user: UsuarioAuth }>('/auth/login', { rut, password });
    localStorage.setItem('pie_cmds_token', data.token);
    localStorage.setItem('pie_cmds_user', JSON.stringify(data.user));
    setUser(data.user);
    const catRes = await api.get<CatalogosPie>('/auth/catalogos');
    setCatalogos(catRes.data);
    if (!data.user.accesoTodosEstablecimientos && data.user.establecimientos.length === 1) {
      setSelectedSedeId(data.user.establecimientos[0].id);
    } else {
      setSelectedSedeId('');
    }
  };

  const refreshUser = async () => {
    const { data } = await api.get<UsuarioAuth>('/auth/me');
    setUser(data);
    localStorage.setItem('pie_cmds_user', JSON.stringify(data));
  };

  return (
    <AuthContext.Provider value={{ user, catalogos, selectedSedeId, setSelectedSedeId, loading, login, refreshUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
