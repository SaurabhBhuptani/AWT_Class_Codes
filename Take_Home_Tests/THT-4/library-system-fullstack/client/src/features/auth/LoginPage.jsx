import React from "react";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Button } from '../../components/Button';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      const session = await login(form);
      navigate(session.role === 'student' ? '/users' : '/books', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-side">
          <div>
            <div className="topbar-kicker"></div>
            <h2>Library Portal</h2>
          </div>
          <p>Login as student or librarian and continue into the portal.</p>
        </div>

        <div className="auth-form-area">
          <h3>Login</h3>
          <p className="auth-hint">Access the library dashboard.</p>
          <form className="form" onSubmit={submit} style={{ marginTop: 24 }}>
            <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <Select label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} options={[{ value: 'student', label: 'Student' }, { value: 'librarian', label: 'Librarian' }]} />
            {error ? <div className="notice error">{error}</div> : null}
            <Button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</Button>
          </form>
          <p className="auth-hint" style={{ marginTop: 18 }}>
            New user? <Link to="/register" style={{ color: 'var(--accent)' }}>Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
