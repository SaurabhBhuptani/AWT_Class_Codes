import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { calculateFine } from "../../../utils/helpers";

const defaults = {
  issue: {
    userEmail: "",
    bookId: "",
    dueDate: "",
  },
  renew: {
    transactionId: "",
    newDueDate: "",
  },
  return: {
    transactionId: "",
    returnDate: "",
  },
};

export default function useTransactionForm(mode, books, transactions) {
  const methods = useForm({
    defaultValues: defaults[mode],
  });

  const { watch, reset } = methods;
  const bookId = watch("bookId");
  const transactionId = watch("transactionId");
  const returnDate = watch("returnDate");

  const selectedTransaction = useMemo(
    () => transactions.find((tx) => tx.id === transactionId),
    [transactions, transactionId]
  );

  const selectedBook = useMemo(() => {
    if (mode === "issue") return books.find((book) => book.id === bookId);
    if (selectedTransaction) {
      return books.find((book) => book.id === selectedTransaction.bookId);
    }
    return null;
  }, [books, bookId, mode, selectedTransaction]);

  const availabilityText = selectedBook
    ? `${selectedBook.availableCopies} of ${selectedBook.copies} available`
    : "Select a book to preview availability";

  const finePreview =
    mode === "return"
      ? calculateFine(selectedTransaction?.dueDate || "", returnDate || "")
      : 0;

  const resetForm = () => reset(defaults[mode]);

  return {
    ...methods,
    selectedBook,
    selectedTransaction,
    availabilityText,
    finePreview,
    resetForm,
  };
}
