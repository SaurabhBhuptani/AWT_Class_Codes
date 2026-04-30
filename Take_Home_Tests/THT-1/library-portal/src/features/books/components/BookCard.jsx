import Badge from "../../../shared/components/Badge";
import Button from "../../../shared/components/Button";
import { formatDate } from "../../../utils/helpers";

export default function BookCard({ book, canManage, onEdit, onDelete }) {
  const statusTone =
    book.availableCopies === 0
      ? "danger"
      : book.availableCopies <= 2
      ? "warning"
      : "success";

  return (
    <article className="book-card">
      <div className="inline-actions" style={{ justifyContent: "space-between" }}>
        <div>
          <h3 className="book-title">{book.title}</h3>
          <div className="book-meta">by {book.author}</div>
        </div>
        <Badge tone={statusTone}>
          {book.availableCopies}/{book.copies}
        </Badge>
      </div>

      <div className="badges">
        <Badge tone="info">{book.category}</Badge>
        <Badge tone="purple">Shelf {book.shelf}</Badge>
        <Badge>⭐ {book.rating}</Badge>
      </div>

      <p className="book-desc">{book.description}</p>

      <div className="card-footer">
        <span>Added: {formatDate(book.createdAt)}</span>
      </div>

      {canManage && (
        <div className="inline-actions">
          <Button variant="secondary" onClick={() => onEdit(book)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => onDelete(book.id)}>
            Delete
          </Button>
        </div>
      )}
    </article>
  );
}
