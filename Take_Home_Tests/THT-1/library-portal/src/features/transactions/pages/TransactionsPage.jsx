import { useEffect, useState } from "react";
import { getBooks, getTransactions, getUsers, issueBook, renewBook, returnBook } from "../../../services/libraryService";
import PageHeader from "../../../shared/components/PageHeader";
import Tabs from "../../../shared/components/Tabs";
import { TRANSACTION_TABS } from "../../../utils/constants";
import StatCard from "../../../shared/components/StatCard";
import IssueBookForm from "../components/IssueBookForm";
import RenewBookForm from "../components/RenewBookForm";
import ReturnBookForm from "../components/ReturnBookForm";

export default function TransactionsPage() {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [tab, setTab] = useState("issue");
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const [bookData, userData, txData] = await Promise.all([
      getBooks(),
      getUsers(),
      getTransactions(),
    ]);

    setBooks(bookData);
    setUsers(userData);
    setTransactions(txData);
  };

  useEffect(() => {
    loadData();
  }, []);

  const refreshAndNotify = async (fn) => {
    try {
      setMessage("");
      await fn();
      await loadData();
      setMessage("Transaction saved successfully");
    } catch (error) {
      setMessage(error.message || "Transaction failed");
    }
  };

  const totalIssued = transactions.filter((tx) => tx.type === "Issue").length;
  const totalReturned = transactions.filter((tx) => tx.status === "Returned").length;
  const fineCollected = transactions.reduce((sum, tx) => sum + Number(tx.fine || 0), 0);

  return (
    <div>
      <PageHeader
        title="Transactions"
        subtitle="Issue, renew, and return books."
      />

      <div className="stats-grid">
        <StatCard label="Issued" value={totalIssued} />
        <StatCard label="Returned" value={totalReturned} tone="green" />
        <StatCard label="Fine Collected" value={`₹${fineCollected}`} tone="amber" />
      </div>

      <Tabs tabs={TRANSACTION_TABS} active={tab} onChange={setTab} />

      {message && <div className="notice">{message}</div>}

      <div className="section-card section-inner">
        {tab === "issue" && (
          <IssueBookForm
            books={books}
            users={users}
            transactions={transactions}
            onSubmit={(values) =>
              refreshAndNotify(() =>
                issueBook({
                  userEmail: values.userEmail,
                  bookId: values.bookId,
                  dueDate: values.dueDate,
                })
              )
            }
            onDone={loadData}
          />
        )}

        {tab === "renew" && (
          <RenewBookForm
            books={books}
            transactions={transactions}
            onSubmit={(values) =>
              refreshAndNotify(() =>
                renewBook({
                  transactionId: values.transactionId,
                  newDueDate: values.newDueDate,
                })
              )
            }
            onDone={loadData}
          />
        )}

        {tab === "return" && (
          <ReturnBookForm
            books={books}
            transactions={transactions}
            onSubmit={(values) =>
              refreshAndNotify(() =>
                returnBook({
                  transactionId: values.transactionId,
                  returnDate: values.returnDate,
                })
              )
            }
            onDone={loadData}
          />
        )}
      </div>
    </div>
  );
}
