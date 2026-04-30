import React from "react";
import { useMemo, useState } from 'react';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';

export function TransactionForm({ mode, books = [], users = [], transactions = [], onSubmit }) {
  const [data, setData] = useState({ bookId: '', userId: '', transactionId: '' });
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const selectedBook = useMemo(() => books.find((b) => (b._id || b.id) === data.bookId), [books, data.bookId]);
  const selectedTx = useMemo(() => transactions.find((t) => (t._id || t.id) === data.transactionId), [transactions, data.transactionId]);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      if (mode === 'issue') await onSubmit({ bookId: data.bookId, userId: data.userId });
      if (mode === 'renew' || mode === 'return') await onSubmit({ transactionId: data.transactionId });
      setMessage('Saved successfully');
      setData({ bookId: '', userId: '', transactionId: '' });
    } catch (error) {
      setMessage(error.response?.data?.message || error.message || 'Operation failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      {mode === 'issue' ? (
        <div className="form-grid">
          <Select
            label="Book"
            value={data.bookId}
            onChange={(e) => setData({ ...data, bookId: e.target.value })}
            options={books.map((b) => ({
              value: b._id || b.id,
              label: `${b.title} (${b.availableCopies}/${b.totalCopies})`,
            }))}
          />
          <Select
            label="User"
            value={data.userId}
            onChange={(e) => setData({ ...data, userId: e.target.value })}
            options={users.map((u) => ({
              value: u._id || u.id,
              label: `${u.name} · ${u.role}`,
            }))}
          />
          <div className="section-card section-inner" style={{ padding: 14 }}>
            <div className="small-muted">Availability preview</div>
            <strong>{selectedBook ? `${selectedBook.availableCopies}/${selectedBook.totalCopies} copies available` : 'Select a book'}</strong>
          </div>
        </div>
      ) : null}

      {mode === 'renew' ? (
        <div className="form-grid">
          <Select
            label="Transaction"
            value={data.transactionId}
            onChange={(e) => setData({ ...data, transactionId: e.target.value })}
            options={transactions
              .filter((t) => t.status !== 'Returned')
              .map((t) => ({
                value: t._id || t.id,
                label: `${t.bookId?.title || 'Book'} · ${t.userId?.name || 'User'}`,
              }))}
          />
          <div className="section-card section-inner" style={{ padding: 14 }}>
            <div className="small-muted">Current due date</div>
            <strong>{selectedTx?.dueDate ? new Date(selectedTx.dueDate).toLocaleDateString() : 'Select transaction'}</strong>
          </div>
        </div>
      ) : null}

      {mode === 'return' ? (
        <div className="form-grid">
          <Select
            label="Transaction"
            value={data.transactionId}
            onChange={(e) => setData({ ...data, transactionId: e.target.value })}
            options={transactions
              .filter((t) => t.status !== 'Returned')
              .map((t) => ({
                value: t._id || t.id,
                label: `${t.bookId?.title || 'Book'} · ${t.userId?.name || 'User'}`,
              }))}
          />
          <div className="section-card section-inner" style={{ padding: 14 }}>
            <div className="small-muted">Fine preview</div>
            <strong>{selectedTx ? 'Calculated on server' : 'Select transaction'}</strong>
          </div>
        </div>
      ) : null}

      {message ? <div className="notice">{message}</div> : null}
      <div className="inline-actions" style={{ justifyContent: 'flex-end' }}>
        <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Submit'}</Button>
      </div>
    </form>
  );
}
