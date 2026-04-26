import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../lib/api.js';

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!localStorage.getItem('nl_token')) { setLoading(false); return; }
    try { setUser(await authApi.me()); }
    catch { localStorage.removeItem('nl_token'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const login = async (email, password) => {
    const d = await authApi.login({ email, password });
    localStorage.setItem('nl_token', d.token);
    setUser(d.user); return d.user;
  };
  const register = async (email, password, role) => {
    const d = await authApi.register({ email, password, role });
    localStorage.setItem('nl_token', d.token);
    await load();
  };
  const logout = () => { localStorage.removeItem('nl_token'); setUser(null); };

  return <Ctx.Provider value={{ user, loading, login, register, logout, refreshUser: load }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
