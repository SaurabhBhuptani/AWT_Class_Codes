import React from "react";
import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { Tabs } from '../../components/Tabs';
import { Badge } from '../../components/Badge';
import { Table } from '../../components/Table';
import { Button } from '../../components/Button';
import { reportsApi } from '../../api/reportsApi';
import { usersApi } from '../../api/usersApi';
import { formatDate } from '../../utils/format';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip,
} from 'recharts';

const tabs = [
  { value: 'overdue', label: 'Overdue Books' },
  { value: 'popular', label: 'Popular Books' },
  { value: 'history', label: 'User History' },
  { value: 'inventory', label: 'Inventory Summary' },
];

export function ReportsPage() {
  const [tab, setTab] = useState('overdue');
  const [payload, setPayload] = useState({ items: [], meta: {}, inventory: null, user: null });
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [filters, setFilters] = useState({ page: 1, limit: 8 });

  const loadUsers = async () => {
    const { data } = await usersApi.list({ page: 1, limit: 1000 });
    const items = data.data.items;
    setUsers(items);
    if (!selectedUser && items.length) setSelectedUser(items[0]._id || items[0].id);
  };

  const loadReport = async () => {
    if (tab === 'overdue') {
      const { data } = await reportsApi.overdue(filters);
      setPayload({ items: data.data.items, meta: data.data, inventory: null, user: null });
    } else if (tab === 'popular') {
      const { data } = await reportsApi.popular(filters);
      setPayload({ items: data.data.items, meta: data.data, inventory: null, user: null });
    } else if (tab === 'history') {
      if (!selectedUser) return;
      const { data } = await reportsApi.history(selectedUser, filters);
      setPayload({ items: data.data.items, meta: data.data, inventory: null, user: data.data.user });
    } else if (tab === 'inventory') {
      const { data } = await reportsApi.inventory();
      setPayload({ items: [], meta: {}, inventory: data.data, user: null });
    }
  };

  useEffect(() => { loadUsers(); }, []);
  useEffect(() => { loadReport(); }, [tab, filters.page, filters.limit, selectedUser]);

  const inventory = payload.inventory || {};

  return (
    <div>
      <PageHeader title="Reports"/>

      <div className="stats-grid">
        <StatCard label="Rows" value={payload.items.length || 0} />
        <StatCard label="Current Tab" value={tab} tone="green" />
        <StatCard label="Books" value={inventory.totalBooks || 0} tone="amber" />
        <StatCard label="Borrowed" value={inventory.borrowedCopies || 0} tone="cyan" />
      </div>

      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'history' ? (
        <div className="section-card section-inner" style={{ marginTop: 18, marginBottom: 18 }}>
          <div className="filter-grid">
            <label className="field">
              <span className="field-label">User</span>
              <select className="select-input" value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
                {users.map((u) => (
                  <option key={u._id || u.id} value={u._id || u.id}>{u.name} · {u.role}</option>
                ))}
              </select>
            </label>
            <div className="section-card section-inner" style={{ padding: 14 }}>
              <div className="small-muted">Selected user</div>
              <strong>{payload.user?.name || 'Select a user'}</strong>
            </div>
            <div className="section-card section-inner" style={{ padding: 14 }}>
              <div className="small-muted">Rows</div>
              <strong>{payload.meta.total || 0}</strong>
            </div>
            <div className="section-card section-inner" style={{ padding: 14 }}>
              <div className="small-muted">Limit</div>
              <strong>{filters.limit}</strong>
            </div>
            <div className="section-card section-inner" style={{ padding: 14 }}>
              <div className="small-muted">Refresh</div>
              <Button variant="secondary" onClick={loadReport}>Reload</Button>
            </div>
          </div>
        </div>
      ) : null}

      <div style={{ marginTop: 18 }}>
        {tab === 'inventory' ? (
          <div className="card-grid">
            <SummaryCard title="Total Books" value={inventory.totalBooks || 0} />
            <SummaryCard title="Total Copies" value={inventory.totalCopies || 0} />
            <SummaryCard title="Available Copies" value={inventory.availableCopies || 0} />
            <SummaryCard title="Borrowed Copies" value={inventory.borrowedCopies || 0} />
            <SummaryCard title="Out of Stock Books" value={inventory.outOfStockBooks || 0} />
            <SummaryCard title="Low Stock Books" value={inventory.lowStockBooks || 0} />
          </div>
        ) : tab === 'popular' ? (
          <div className="section-card section-inner">
            <h3 style={{ marginTop: 0 }}>Popular Books</h3>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={payload.items || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="title" stroke="#94a3b8" interval={0} angle={-20} textAnchor="end" height={80} />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="issueCount" fill="#38bdf8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ marginTop: 18 }}>
              <Table
                columns={[{ label: 'Title' }, { label: 'Author' }, { label: 'Issues' }, { label: 'Availability' }]}
                data={payload.items || []}
                emptyText="No popular books yet"
                renderRow={(row) => (
                  <>
                    <td>{row.title}</td>
                    <td>{row.author}</td>
                    <td>{row.issueCount}</td>
                    <td><Badge tone={row.availableCopies === 0 ? 'danger' : 'success'}>{row.availableCopies}/{row.totalCopies}</Badge></td>
                  </>
                )}
              />
            </div>
          </div>
        ) : tab === 'overdue' ? (
          <Table
            columns={[{ label: 'Book' }, { label: 'User' }, { label: 'Issue' }, { label: 'Due' }, { label: 'Status' }, { label: 'Fine' }]}
            data={payload.items || []}
            emptyText="No overdue books"
            renderRow={(row) => (
              <>
                <td>{row.bookId?.title || 'Book'}</td>
                <td>{row.userId?.name || 'User'}</td>
                <td>{formatDate(row.issueDate)}</td>
                <td>{formatDate(row.dueDate)}</td>
                <td><Badge tone="danger">{row.status}</Badge></td>
                <td>₹{row.fine || 0}</td>
              </>
            )}
          />
        ) : (
          <Table
            columns={[{ label: 'Book' }, { label: 'User' }, { label: 'Issue' }, { label: 'Due' }, { label: 'Return' }, { label: 'Fine' }]}
            data={payload.items || []}
            emptyText="No history"
            renderRow={(row) => (
              <>
                <td>{row.bookId?.title || 'Book'}</td>
                <td>{row.userId?.name || 'User'}</td>
                <td>{formatDate(row.issueDate)}</td>
                <td>{formatDate(row.dueDate)}</td>
                <td>{formatDate(row.returnDate)}</td>
                <td>₹{row.fine || 0}</td>
              </>
            )}
          />
        )}
      </div>

      {tab !== 'inventory' ? (
        <div className="pagination">
          <div className="pagination-info">Page {payload.meta?.page || 1} of {payload.meta?.totalPages || 1}</div>
          <div className="inline-actions">
            <Button variant="secondary" disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: Math.max(filters.page - 1, 1) })}>Previous</Button>
            <Button variant="secondary" disabled={filters.page >= (payload.meta?.totalPages || 1)} onClick={() => setFilters({ ...filters, page: Math.min(filters.page + 1, payload.meta?.totalPages || 1) })}>Next</Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SummaryCard({ title, value }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{title}</div>
      <div className="stat-value cyan">{value}</div>
    </div>
  );
}
