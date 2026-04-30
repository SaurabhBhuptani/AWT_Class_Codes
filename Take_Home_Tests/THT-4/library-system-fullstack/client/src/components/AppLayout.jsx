import React from "react";
import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function AppLayout() {
  const { auth, logout, notice, refreshNotice } = useAuth();
  const librarian = auth?.role === 'librarian';

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <div className="topbar-kicker">Library Portal</div>
          <div className="topbar-title"></div>
        </div>

        <nav className="topbar-nav">
          <NavLink to="/books" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`.trim()}>Books</NavLink>
          <NavLink to="/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`.trim()}>{librarian ? 'Users' : 'Dashboard'}</NavLink>
          {librarian ? <NavLink to="/transactions" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`.trim()}>Transactions</NavLink> : null}
          {librarian ? <NavLink to="/reports" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`.trim()}>Reports</NavLink> : null}
        </nav>

        <div className="topbar-user">
          <div className="user-pill">{auth?.user?.name} · {auth?.role}</div>
          <button className="btn btn-secondary" onClick={logout}>Logout</button>
        </div>
      </header>

      <main className="page-wrap">
        {notice ? (
          <div className={`notice ${notice.toLowerCase().includes('forbidden') ? 'error' : ''}`}>
            {notice}
            <button className="btn btn-ghost" style={{ marginLeft: 12 }} onClick={refreshNotice}>Dismiss</button>
          </div>
        ) : null}
        <Outlet />
      </main>
    </div>
  );
}
