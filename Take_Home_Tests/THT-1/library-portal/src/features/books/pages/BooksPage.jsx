import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import PageHeader from "../../../shared/components/PageHeader";
import StatCard from "../../../shared/components/StatCard";
import BookFilters from "../components/BookFilters";
import BookList from "../components/BookList";
import BookModal from "../components/BookModal";
import { deleteBook, getBooks, upsertBook } from "../../../services/libraryService";
import { sortBooks } from "../../../utils/helpers";
import Button from "../../../shared/components/Button";

export default function BooksPage() {
  const { auth } = useAuth();
  const canManage = auth?.role === "librarian";

  const [books, setBooks] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    availability: "All",
    sortBy: "createdAt",
    order: "desc",
  });
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [message, setMessage] = useState("");

  const loadBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    let list = [...books];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (book) =>
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.isbn.toLowerCase().includes(q)
      );
    }

    if (filters.category !== "All") {
      list = list.filter((book) => book.category === filters.category);
    }

    if (filters.availability !== "All") {
      list = list.filter((book) => {
        if (filters.availability === "Available") return book.availableCopies > 0;
        if (filters.availability === "Low Stock") return book.availableCopies > 0 && book.availableCopies <= 2;
        if (filters.availability === "Out of Stock") return book.availableCopies === 0;
        return true;
      });
    }

    return sortBooks(list, filters.sortBy, filters.order);
  }, [books, filters]);

  const itemsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / itemsPerPage));
  const visibleBooks = filteredBooks.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  useEffect(() => {
    setPage(1);
  }, [filters.search, filters.category, filters.availability, filters.sortBy, filters.order]);

  const stats = useMemo(() => {
    const total = books.length;
    const available = books.filter((book) => book.availableCopies > 0).length;
    const lowStock = books.filter((book) => book.availableCopies > 0 && book.availableCopies <= 2).length;
    const outOfStock = books.filter((book) => book.availableCopies === 0).length;

    return { total, available, lowStock, outOfStock };
  }, [books]);

  const handleSave = async (payload) => {
    await upsertBook(payload);
    setMessage("Book saved successfully");
    await loadBooks();
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    setMessage("Book deleted successfully");
    await loadBooks();
  };

  return (
    <div>
      <PageHeader
        title="Book Catalogue"
        actionLabel={canManage ? "Add Book" : null}
        onAction={canManage ? () => { setEditingBook(null); setModalOpen(true); } : null}
      />

      <div className="stats-grid">
        <StatCard label="Total Books" value={stats.total} />
        <StatCard label="Available" value={stats.available} tone="green" />
        <StatCard label="Low Stock" value={stats.lowStock} tone="amber" />
        <StatCard label="Out of Stock" value={stats.outOfStock} tone="rose" />
      </div>

      <BookFilters
        filters={filters}
        onChange={(patch) => {
          setFilters((prev) => ({ ...prev, ...patch }));
          setPage(1);
        }}
      />

      {message && <div className="notice">{message}</div>}

      <BookList
        books={visibleBooks}
        canManage={canManage}
        onEdit={(book) => {
          setEditingBook(book);
          setModalOpen(true);
        }}
        onDelete={handleDelete}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      <BookModal
        open={modalOpen}
        book={editingBook}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
