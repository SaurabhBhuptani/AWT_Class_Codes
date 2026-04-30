import Table from "../../../shared/components/Table";
import Badge from "../../../shared/components/Badge";
import { formatDate } from "../../../utils/helpers";

export default function OverdueTable({ rows }) {
  const columns = [
    { label: "Book" },
    { label: "User" },
    { label: "Due Date" },
    { label: "Late Days" },
    { label: "Fine Preview" },
  ];

  return (
    <Table
      columns={columns}
      data={rows}
      emptyText="No overdue books"
      renderRow={(row) => (
        <>
          <td>{row.bookTitle}</td>
          <td>{row.userName}</td>
          <td>{formatDate(row.dueDate)}</td>
          <td>{row.lateDays}</td>
          <td>
            <Badge tone="danger">₹{row.finePreview}</Badge>
          </td>
        </>
      )}
    />
  );
}
