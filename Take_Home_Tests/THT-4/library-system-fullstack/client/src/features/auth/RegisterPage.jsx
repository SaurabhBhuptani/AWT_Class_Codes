import React from "react";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Button } from '../../components/Button';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student', studentId: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      const session = await registerUser(form);
      navigate(session.role === 'student' ? '/users' : '/books', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed');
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
          <p>Create a new account</p>
        </div>

        <div className="auth-form-area">
          <h3>Register</h3>
          <p className="auth-hint">Create a new account.</p>
          <form className="form" onSubmit={submit} style={{ marginTop: 24 }}>
            <div className="form-grid">
              <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <Input label="Student ID" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} />
            </div>
            <Select label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} options={[{ value: 'student', label: 'Student' }, { value: 'librarian', label: 'Librarian' }]} />
            {error ? <div className="notice error">{error}</div> : null}
            <Button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Register'}</Button>
          </form>
          <p className="auth-hint" style={{ marginTop: 18 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--accent)' }}>Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
