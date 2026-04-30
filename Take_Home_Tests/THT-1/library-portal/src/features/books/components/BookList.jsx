import Button from "../../../shared/components/Button";
import BookCard from "./BookCard";

export default function BookList({
  books,
  canManage,
  onEdit,
  onDelete,
  page,
  totalPages,
  onPageChange,
}) {
  return (
    <div>
      {books.length === 0 ? (
        <div className="empty-state">No books found</div>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              canManage={canManage}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      <div className="pagination">
        <div className="pagination-info">
          Page <strong>{page}</strong> of <strong>{totalPages}</strong>
        </div>

        <div className="inline-actions">
          <Button
            variant="secondary"
            onClick={() => onPageChange(Math.max(page - 1, 1))}
            disabled={page === 1}
          >
            Previous
          </Button>
          <Button
            variant="secondary"
            onClick={() => onPageChange(Math.min(page + 1, totalPages))}
            disabled={page >= totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
