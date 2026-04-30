import React from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/authApi';
import { clearSession, getSession, setSession } from '../utils/session';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getSession());
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const sync = () => setAuth(getSession());

    const onUnauthorized = (e) => {
      clearSession();
      setAuth(null);
      setNotice(e.detail?.message || 'Session expired');
      window.location.assign('/login');
    };

    const onForbidden = (e) => {
      setNotice(e.detail?.message || 'Forbidden');
    };

    const onUpdate = () => sync();

    window.addEventListener('session:updated', onUpdate);
    window.addEventListener('auth:unauthorized', onUnauthorized);
    window.addEventListener('auth:forbidden', onForbidden);

    return () => {
      window.removeEventListener('session:updated', onUpdate);
      window.removeEventListener('auth:unauthorized', onUnauthorized);
      window.removeEventListener('auth:forbidden', onForbidden);
    };
  }, []);

  const hydrate = (data) => {
    const next = {
      accessToken: data.accessToken,
      user: data.user,
      role: data.user.role,
    };
    setSession(next);
    setAuth(next);
    return next;
  };

  const login = async (payload) => {
    const { data } = await authApi.login(payload);
    return hydrate(data.data);
  };

  const register = async (payload) => {
    const { data } = await authApi.register(payload);
    return hydrate(data.data);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {}
    clearSession();
    setAuth(null);
    window.location.assign('/login');
  };

  const refreshNotice = () => setNotice('');

  const value = useMemo(() => ({
    auth,
    notice,
    refreshNotice,
    setNotice,
    isAuthenticated: Boolean(auth?.accessToken),
    login,
    register,
    logout,
  }), [auth, notice]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
