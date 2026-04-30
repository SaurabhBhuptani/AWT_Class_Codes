import React from "react";
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { Input } from '../../components/Input';
import { usersApi } from '../../api/usersApi';
import { transactionsApi } from '../../api/transactionsApi';
import { formatDate } from '../../utils/format';

export function UsersPage() {
  const { auth } = useAuth();
  const librarian = auth?.role === 'librarian';
  const [users, setUsers] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filters, setFilters] = useState({ search: '', role: 'All', page: 1, limit: 8, sortBy: 'createdAt', order: 'desc' });
  const [message, setMessage] = useState('');
  const [studentData, setStudentData] = useState({ user: null, items: [], total: 0, page: 1, totalPages: 1 });

  const loadUsers = async () => {
    const { data } = await usersApi.list(filters);
    setUsers(data.data.items);
    setMeta({ page: data.data.page, totalPages: data.data.totalPages, total: data.data.total });
  };

  const loadStudent = async () => {
    const { data } = await transactionsApi.myHistory({ page: 1, limit: 10 });
    setStudentData({
      user: data.data.user,
      items: data.data.items,
      total: data.data.total,
      page: data.data.page,
      totalPages: data.data.totalPages,
    });
  };

  useEffect(() => {
    if (librarian) loadUsers();
    else loadStudent();
  }, [librarian, filters.search, filters.role, filters.page, filters.limit, filters.sortBy, filters.order]);

  const remove = async (id) => {
    await usersApi.remove(id);
    setMessage('User deleted');
    await loadUsers();
  };

  return (
    <div>
      <PageHeader
        title={librarian ? 'Users' : 'Dashboard'}
        subtitle={librarian ? 'Manage Users' : 'Your borrowed books and transaction history.'}
      />

      {librarian ? (
        <>
          <div className="stats-grid">
            <StatCard label="Total Users" value={meta.total} />
            <StatCard label="Page" value={meta.page} tone="green" />
            <StatCard label="Visible" value={users.length} tone="amber" />
            <StatCard label="Role" value="librarian" tone="cyan" />
          </div>

          <div className="section-card section-inner" style={{ marginBottom: 18 }}>
            <div className="filter-grid">
              <Input label="Search" placeholder="Name, email, student ID..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })} />
              <Select label="Role" value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value, page: 1 })} options={['All', 'student', 'librarian']} />
              <Select label="Limit" value={filters.limit} onChange={(e) => setFilters({ ...filters, limit: Number(e.target.value), page: 1 })} options={[8, 12, 20]} />
              <Select label="Sort By" value={filters.sortBy} onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })} options={['createdAt', 'name', 'email', 'role']} />
              <Select label="Order" value={filters.order} onChange={(e) => setFilters({ ...filters, order: e.target.value })} options={['desc', 'asc']} />
            </div>
          </div>

          {message ? <div className="notice">{message}</div> : null}

          <div className="card-grid">
            {users.map((user) => (
              <div key={user._id || user.id} className="user-card">
                <div className="inline-actions" style={{ justifyContent: 'space-between' }}>
                  <div>
                    <h3 className="book-title">{user.name}</h3>
                    <div className="small-muted">{user.email}</div>
                  </div>
                  <Badge tone={user.role === 'librarian' ? 'purple' : 'info'}>{user.role}</Badge>
                </div>
                <div className="small-muted">Student ID: {user.studentId || '—'}</div>
                <div className="card-footer">
                  <span>Joined: {formatDate(user.createdAt)}</span>
                </div>
                <div className="inline-actions">
                  <Button variant="danger" onClick={() => remove(user._id || user.id)}>Delete</Button>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination">
            <div className="pagination-info">Page {meta.page} of {meta.totalPages}</div>
            <div className="inline-actions">
              <Button variant="secondary" disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: Math.max(filters.page - 1, 1) })}>Previous</Button>
              <Button variant="secondary" disabled={filters.page >= meta.totalPages} onClick={() => setFilters({ ...filters, page: Math.min(filters.page + 1, meta.totalPages) })}>Next</Button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="stats-grid">
            <StatCard label="Borrowed Books" value={studentData.items.filter((t) => t.status !== 'Returned').length} />
            <StatCard label="History" value={studentData.total} tone="green" />
            <StatCard label="Role" value={auth?.role || 'student'} tone="amber" />
            <StatCard label="User" value={studentData.user?.name || auth?.user?.name || '-'} tone="cyan" />
          </div>

          <div className="section-card section-inner" style={{ marginBottom: 18 }}>
            <h3 style={{ marginTop: 0 }}>Current Profile</h3>
            <p className="small-muted">Name: {studentData.user?.name || auth?.user?.name}</p>
            <p className="small-muted">Email: {studentData.user?.email || auth?.user?.email}</p>
            <p className="small-muted">Student ID: {studentData.user?.studentId || auth?.user?.studentId || '—'}</p>
          </div>

          <Table
            columns={[{ label: 'Book' }, { label: 'Issue Date' }, { label: 'Due Date' }, { label: 'Status' }, { label: 'Fine' }]}
            data={studentData.items}
            emptyText="No transactions yet"
            renderRow={(row) => (
              <>
                <td>{row.bookId?.title || 'Book'}</td>
                <td>{formatDate(row.issueDate)}</td>
                <td>{formatDate(row.dueDate)}</td>
                <td><Badge tone={row.status === 'Returned' ? 'success' : 'warning'}>{row.status}</Badge></td>
                <td>₹{row.fine || 0}</td>
              </>
            )}
          />
        </>
      )}
    </div>
  );
}
