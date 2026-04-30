import React from "react";
import { useEffect, useState } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Button } from './Button';

const empty = { title: '', author: '', isbn: '', totalCopies: 1 };

export function BookModal({ open, book, onClose, onSave }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setError('');
    setForm(book ? {
      title: book.title || '',
      author: book.author || '',
      isbn: book.isbn || '',
      totalCopies: book.totalCopies ?? 1,
    } : empty);
  }, [open, book]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      await onSave({
        ...form,
        totalCopies: Number(form.totalCopies),
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} title={book ? 'Edit Book' : 'Add Book'} onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <div className="form-grid">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
          <Input label="ISBN" value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} />
          <Input label="Total Copies" type="number" min="1" value={form.totalCopies} onChange={(e) => setForm({ ...form, totalCopies: e.target.value })} />
        </div>
        {error ? <div className="notice error">{error}</div> : null}
        <div className="inline-actions" style={{ justifyContent: 'flex-end' }}>
          <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
        </div>
      </form>
    </Modal>
  );
}
