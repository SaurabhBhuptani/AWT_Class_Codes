import Table from "../../../shared/components/Table";
import Badge from "../../../shared/components/Badge";
import { formatDate, formatDateTime } from "../../../utils/helpers";

export default function TransactionHistoryTable({ rows }) {
  const columns = [
    { label: "Type" },
    { label: "Book" },
    { label: "User" },
    { label: "Status" },
    { label: "Due Date" },
    { label: "Return Date" },
    { label: "Fine" },
    { label: "Created" },
  ];

  return (
    <Table
      columns={columns}
      data={rows}
      emptyText="No transaction history"
      renderRow={(row) => (
        <>
          <td>{row.type}</td>
          <td>{row.bookTitle}</td>
          <td>{row.userName}</td>
          <td>
            <Badge tone={row.status === "Returned" ? "success" : "warning"}>
              {row.status}
            </Badge>
          </td>
          <td>{formatDate(row.dueDate)}</td>
          <td>{formatDate(row.returnDate)}</td>
          <td>₹{row.fine || 0}</td>
          <td>{formatDateTime(row.createdAt)}</td>
        </>
      )}
    />
  );
}
