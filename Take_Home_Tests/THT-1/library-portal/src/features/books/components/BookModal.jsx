import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { BOOK_CATEGORIES } from "../../../utils/constants";
import Modal from "../../../shared/components/Modal";
import Input from "../../../shared/components/Input";
import Select from "../../../shared/components/Select";
import Button from "../../../shared/components/Button";

const empty = {
  title: "",
  author: "",
  category: "Programming",
  isbn: "",
  copies: 1,
  rating: 4.5,
  shelf: "",
  description: "",
};

export default function BookModal({ open, book, onClose, onSave }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: empty,
  });

  useEffect(() => {
    if (!open) return;

    reset(
      book
        ? {
            title: book.title,
            author: book.author,
            category: book.category,
            isbn: book.isbn,
            copies: book.copies,
            rating: book.rating,
            shelf: book.shelf,
            description: book.description,
          }
        : empty
    );
  }, [open, book, reset]);

  const submit = async (values) => {
    await onSave({
      ...values,
      copies: Number(values.copies),
      rating: Number(values.rating),
      id: book?.id,
    });
    onClose();
  };

  return (
    <Modal open={open} title={book ? "Edit Book" : "Add Book"} onClose={onClose} width="920px">
      <form className="form" onSubmit={handleSubmit(submit)}>
        <div className="form-grid">
          <Input
            label="Title"
            error={errors.title?.message}
            {...register("title", { required: "Title is required" })}
          />

          <Input
            label="Author"
            error={errors.author?.message}
            {...register("author", { required: "Author is required" })}
          />

          <Select
            label="Category"
            options={BOOK_CATEGORIES}
            error={errors.category?.message}
            {...register("category", { required: "Category is required" })}
          />

          <Input
            label="ISBN"
            error={errors.isbn?.message}
            {...register("isbn", { required: "ISBN is required" })}
          />

          <Input
            label="Copies"
            type="number"
            error={errors.copies?.message}
            {...register("copies", {
              required: "Copies is required",
              min: { value: 1, message: "Minimum 1 copy required" },
            })}
          />

          <Input
            label="Rating"
            type="number"
            step="0.1"
            min="1"
            max="5"
            error={errors.rating?.message}
            {...register("rating", {
              required: "Rating is required",
              min: { value: 1, message: "Minimum rating is 1" },
              max: { value: 5, message: "Maximum rating is 5" },
            })}
          />

          <Input
            label="Shelf"
            error={errors.shelf?.message}
            {...register("shelf", { required: "Shelf is required" })}
          />
        </div>

        <label className="field">
          <span className="field-label">Description</span>
          <textarea
            className="textarea-input"
            {...register("description")}
          />
        </label>

        <div className="inline-actions" style={{ justifyContent: "flex-end" }}>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
