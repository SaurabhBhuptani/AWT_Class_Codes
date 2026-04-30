import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";
import Select from "../../../shared/components/Select";
import { formatDate } from "../../../utils/helpers";
import useTransactionForm from "../hooks/useTransactionForm";

export default function IssueBookForm({ books, users, transactions, onSubmit, onDone }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    selectedBook,
    availabilityText,
    resetForm,
  } = useTransactionForm("issue", books, transactions);

  const students = users.filter((user) => user.role === "student");

  const submit = async (values) => {
    await onSubmit(values);
    resetForm();
    onDone?.();
  };

  return (
    <form className="form" onSubmit={handleSubmit(submit)}>
      <div className="form-grid">
        <Select
          label="Student"
          options={students.map((user) => ({
            value: user.email,
            label: `${user.name} (${user.email})`,
          }))}
          error={errors.userEmail?.message}
          {...register("userEmail", { required: "Student is required" })}
        />

        <Select
          label="Book"
          options={books.map((book) => ({
            value: book.id,
            label: `${book.title} — ${book.availableCopies}/${book.copies}`,
          }))}
          error={errors.bookId?.message}
          {...register("bookId", { required: "Book is required" })}
        />

        <Input
          label="Due Date"
          type="date"
          error={errors.dueDate?.message}
          {...register("dueDate", { required: "Due date is required" })}
        />

        <div className="section-card" style={{ padding: 16 }}>
          <strong>Availability Preview</strong>
          <p className="small-muted" style={{ marginTop: 10 }}>{availabilityText}</p>
          {selectedBook && (
            <p className="small-muted" style={{ marginTop: 10 }}>
              {selectedBook.title} · Added on {formatDate(selectedBook.createdAt)}
            </p>
          )}
        </div>
      </div>

      <div className="inline-actions" style={{ justifyContent: "flex-end" }}>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Issuing..." : "Issue Book"}
        </Button>
      </div>
    </form>
  );
}
