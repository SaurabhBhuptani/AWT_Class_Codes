import { useEffect, useState } from "react";
import { getStudentDashboard } from "../../../services/libraryService";
import PageHeader from "../../../shared/components/PageHeader";
import StatCard from "../../../shared/components/StatCard";
import Table from "../../../shared/components/Table";
import Badge from "../../../shared/components/Badge";
import { formatDate, formatDateTime } from "../../../utils/helpers";

export default function StudentDashboard({ email }) {
  const [data, setData] = useState({
    user: null,
    borrowedBooks: [],
    recentTransactions: [],
  });

  useEffect(() => {
    const load = async () => {
      const result = await getStudentDashboard(email);
      setData(result);
    };
    load();
  }, [email]);

  const columns = [
    { label: "Book" },
    { label: "Due Date" },
    { label: "Transaction" },
    { label: "Status" },
  ];

  return (
    <div>
      <PageHeader
        title="Student Dashboard"
        subtitle="Personal borrowed books and recent transactions."
      />

      <div className="stats-grid">
        <StatCard label="Borrowed Books" value={data.borrowedBooks.length} />
        <StatCard label="Current Role" value={data.user?.role || "student"} tone="green" />
        <StatCard label="Joined" value={formatDate(data.user?.joinedAt)} tone="amber" />
      </div>

      <div className="section-card section-inner" style={{ marginBottom: 18 }}>
        <h3 style={{ marginTop: 0 }}>Borrowed Books</h3>
        {data.borrowedBooks.length === 0 ? (
          <p className="small-muted">No borrowed books right now.</p>
        ) : (
          <div className="user-grid">
            {data.borrowedBooks.map((book) => (
              <div key={book.transactionId} className="user-card" style={{ padding: 16 }}>
                <div className="inline-actions" style={{ justifyContent: "space-between" }}>
                  <div>
                    <strong>{book.bookTitle}</strong>
                    <div className="small-muted">Due: {formatDate(book.dueDate)}</div>
                  </div>
                  <Badge tone="info">Active</Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Table
        columns={columns}
        data={data.recentTransactions}
        emptyText="No recent transactions"
        renderRow={(row) => (
          <>
            <td>{row.bookTitle}</td>
            <td>{formatDate(row.dueDate)}</td>
            <td>{row.type}</td>
            <td>
              <Badge tone={row.status === "Returned" ? "success" : "warning"}>
                {row.status}
              </Badge>
            </td>
          </>
        )}
      />

      <div className="section-card section-inner" style={{ marginTop: 18 }}>
        <h3 style={{ marginTop: 0 }}>Latest Profile Snapshot</h3>
        <p className="small-muted">
          {data.user?.name} · {data.user?.email} · Joined {formatDateTime(data.user?.joinedAt)}
        </p>
      </div>
    </div>
  );
}
