import React from "react";
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Button } from '../../components/Button';
import { BookModal } from '../../components/BookModal';
import { Badge } from '../../components/Badge';
import { booksApi } from '../../api/booksApi';
import { formatDate } from '../../utils/format';

export function BooksPage() {
  const { auth } = useAuth();
  const librarian = auth?.role === 'librarian';
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [filters, setFilters] = useState({ search: '', page: 1, limit: 6, sortBy: 'createdAt', order: 'desc' });
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await booksApi.list(filters);
      setBooks(data.data.items);
      setMeta({ page: data.data.page, totalPages: data.data.totalPages, total: data.data.total });
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [filters.search, filters.page, filters.limit, filters.sortBy, filters.order]);

  const save = async (payload) => {
    if (editing) {
      await booksApi.update(editing._id || editing.id, payload);
      setMessage('Book updated');
    } else {
      await booksApi.create(payload);
      setMessage('Book created');
    }
    setOpen(false);
    setEditing(null);
    await load();
  };

  const remove = async (id) => {
    await booksApi.remove(id);
    setMessage('Book deleted');
    await load();
  };

  return (
    <div>
      <PageHeader
        title="Books"
        actionLabel={librarian ? 'Add Book' : null}
        onAction={librarian ? () => { setEditing(null); setOpen(true); } : null}
      />

      <div className="stats-grid">
        <StatCard label="Total Books" value={meta.total} />
        <StatCard label="Page" value={meta.page} tone="green" />
        <StatCard label="Visible" value={books.length} tone="amber" />
        <StatCard label="Role" value={auth?.role || '-'} tone="cyan" />
      </div>

      <div className="section-card section-inner" style={{ marginBottom: 18 }}>
        <div className="filter-grid">
          <Input label="Search" placeholder="Title, author, ISBN..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })} />
          <Select label="Sort By" value={filters.sortBy} onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })} options={['createdAt', 'title', 'author', 'isbn', 'availableCopies', 'totalCopies']} />
          <Select label="Order" value={filters.order} onChange={(e) => setFilters({ ...filters, order: e.target.value })} options={['desc', 'asc']} />
          <Select label="Limit" value={filters.limit} onChange={(e) => setFilters({ ...filters, limit: Number(e.target.value), page: 1 })} options={[6, 10, 20]} />
          <div className="inline-actions" style={{ alignItems: 'end' }}>
            <Button variant="secondary" onClick={load}>Refresh</Button>
          </div>
        </div>
      </div>

      {message ? <div className="notice">{message}</div> : null}

      {loading ? <div className="empty-state">Loading books...</div> : (
        <div className="card-grid">
          {books.map((book) => (
            <div key={book._id || book.id} className="book-card">
              <div className="inline-actions" style={{ justifyContent: 'space-between' }}>
                <div>
                  <h3 className="book-title">{book.title}</h3>
                  <div className="small-muted">{book.author}</div>
                </div>
                <Badge tone={book.availableCopies === 0 ? 'danger' : book.availableCopies <= 2 ? 'warning' : 'success'}>
                  {book.availableCopies}/{book.totalCopies}
                </Badge>
              </div>
              <p className="book-desc">{book.isbn}</p>
              <div className="card-footer">
                <span>Added: {formatDate(book.createdAt)}</span>
              </div>
              {librarian ? (
                <div className="inline-actions">
                  <Button variant="secondary" onClick={() => { setEditing(book); setOpen(true); }}>Edit</Button>
                  <Button variant="danger" onClick={() => remove(book._id || book.id)}>Delete</Button>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}

      <div className="pagination">
        <div className="pagination-info">Page {meta.page} of {meta.totalPages}</div>
        <div className="inline-actions">
          <Button variant="secondary" disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: Math.max(filters.page - 1, 1) })}>Previous</Button>
          <Button variant="secondary" disabled={filters.page >= meta.totalPages} onClick={() => setFilters({ ...filters, page: Math.min(filters.page + 1, meta.totalPages) })}>Next</Button>
        </div>
      </div>

      <BookModal open={open} book={editing} onClose={() => { setOpen(false); setEditing(null); }} onSave={save} />
    </div>
  );
}
