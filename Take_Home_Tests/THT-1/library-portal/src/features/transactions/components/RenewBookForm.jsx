import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";
import Select from "../../../shared/components/Select";
import Badge from "../../../shared/components/Badge";
import useTransactionForm from "../hooks/useTransactionForm";

export default function RenewBookForm({ books, transactions, onSubmit, onDone }) {
  const openTransactions = transactions.filter((tx) => tx.status !== "Returned");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    selectedTransaction,
    availabilityText,
    resetForm,
  } = useTransactionForm("renew", books, openTransactions);

  const submit = async (values) => {
    await onSubmit(values);
    resetForm();
    onDone?.();
  };

  return (
    <form className="form" onSubmit={handleSubmit(submit)}>
      <div className="form-grid">
        <Select
          label="Active Transaction"
          options={openTransactions.map((tx) => ({
            value: tx.id,
            label: `${tx.bookTitle} — ${tx.userName}`,
          }))}
          error={errors.transactionId?.message}
          {...register("transactionId", { required: "Transaction is required" })}
        />

        <Input
          label="New Due Date"
          type="date"
          error={errors.newDueDate?.message}
          {...register("newDueDate", { required: "New due date is required" })}
        />

        <div className="section-card" style={{ padding: 16 }}>
          <strong>Availability Preview</strong>
          <p className="small-muted" style={{ marginTop: 10 }}>{availabilityText}</p>
        </div>

        <div className="section-card" style={{ padding: 16 }}>
          <strong>Renewal Preview</strong>
          {selectedTransaction ? (
            <div style={{ marginTop: 10 }}>
              <Badge tone="warning">Current Due: {selectedTransaction.dueDate}</Badge>
              <p className="small-muted" style={{ marginTop: 10 }}>
                Extends the borrowed book without changing inventory.
              </p>
            </div>
          ) : (
            <p className="small-muted" style={{ marginTop: 10 }}>Select a transaction.</p>
          )}
        </div>
      </div>

      <div className="inline-actions" style={{ justifyContent: "flex-end" }}>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Renewing..." : "Renew Book"}
        </Button>
      </div>
    </form>
  );
}
