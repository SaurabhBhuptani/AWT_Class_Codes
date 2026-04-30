import React from "react";
import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { Tabs } from '../../components/Tabs';
import { Button } from '../../components/Button';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { TransactionForm } from '../../components/TransactionForm';
import { transactionsApi } from '../../api/transactionsApi';
import { booksApi } from '../../api/booksApi';
import { usersApi } from '../../api/usersApi';
import { Select } from '../../components/Select';
import { formatDate } from '../../utils/format';

const tabs = [
  { value: 'issue', label: 'Issue Book' },
  { value: 'renew', label: 'Renew Book' },
  { value: 'return', label: 'Return Book' },
];

export function TransactionsPage() {
  const [tab, setTab] = useState('issue');
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState('');
  const [filters, setFilters] = useState({ page: 1, limit: 8, status: 'All' });
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });

  const load = async () => {
    const [booksRes, usersRes, txRes] = await Promise.all([
      booksApi.list({ limit: 1000, page: 1 }),
      usersApi.list({ limit: 1000, page: 1 }),
      transactionsApi.list(filters),
    ]);
    setBooks(booksRes.data.data.items);
    setUsers(usersRes.data.data.items);
    setTransactions(txRes.data.data.items);
    setMeta({ page: txRes.data.data.page, totalPages: txRes.data.data.totalPages, total: txRes.data.data.total });
  };

  useEffect(() => { load(); }, [filters.page, filters.limit, filters.status]);

  const handle = async (payload) => {
    if (tab === 'issue') await transactionsApi.issue(payload);
    if (tab === 'renew') await transactionsApi.renew(payload.transactionId);
    if (tab === 'return') await transactionsApi.return(payload.transactionId);
    setMessage('Saved successfully');
    await load();
  };

  const totalActive = transactions.filter((t) => t.status !== 'Returned').length;
  const totalFine = transactions.reduce((sum, t) => sum + Number(t.fine || 0), 0);

  return (
    <div>
      <PageHeader title="Transactions" subtitle="Issue, renew, and return books with stock and fine updates." />

      <div className="stats-grid">
        <StatCard label="Total" value={meta.total} />
        <StatCard label="Active" value={totalActive} tone="green" />
        <StatCard label="Fine" value={`₹${totalFine}`} tone="amber" />
        <StatCard label="Tab" value={tab} tone="cyan" />
      </div>

      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {message ? <div className="notice">{message}</div> : null}

      <div className="section-card section-inner" style={{ marginTop: 18, marginBottom: 18 }}>
        <TransactionForm mode={tab} books={books} users={users} transactions={transactions} onSubmit={handle} />
      </div>

      <div className="section-card section-inner">
        <div className="inline-actions" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
          <h3 style={{ margin: 0 }}>Transaction History</h3>
          <Select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
            options={['All', 'Issued', 'Renewed', 'Returned']}
            style={{ minWidth: 180 }}
          />
        </div>

        <Table
          columns={[{ label: 'Book' }, { label: 'User' }, { label: 'Issue' }, { label: 'Due' }, { label: 'Return' }, { label: 'Status' }, { label: 'Fine' }]}
          data={transactions}
          emptyText="No transactions found"
          renderRow={(row) => (
            <>
              <td>{row.bookId?.title || 'Book'}</td>
              <td>{row.userId?.name || 'User'}</td>
              <td>{formatDate(row.issueDate)}</td>
              <td>{formatDate(row.dueDate)}</td>
              <td>{formatDate(row.returnDate)}</td>
              <td><Badge tone={row.status === 'Returned' ? 'success' : 'warning'}>{row.status}</Badge></td>
              <td>₹{row.fine || 0}</td>
            </>
          )}
        />
      </div>

      <div className="pagination">
        <div className="pagination-info">Page {meta.page} of {meta.totalPages}</div>
        <div className="inline-actions">
          <Button variant="secondary" disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: Math.max(filters.page - 1, 1) })}>Previous</Button>
          <Button variant="secondary" disabled={filters.page >= meta.totalPages} onClick={() => setFilters({ ...filters, page: Math.min(filters.page + 1, meta.totalPages) })}>Next</Button>
        </div>
      </div>
    </div>
  );
}
