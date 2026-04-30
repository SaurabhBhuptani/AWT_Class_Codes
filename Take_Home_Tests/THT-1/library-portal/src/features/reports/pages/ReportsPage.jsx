import { useEffect, useMemo, useState } from "react";
import PageHeader from "../../../shared/components/PageHeader";
import StatCard from "../../../shared/components/StatCard";
import ReportTabs from "../components/ReportTabs";
import OverdueTable from "../components/OverdueTable";
import IssuedBooksChart from "../components/IssuedBooksChart";
import TransactionHistoryTable from "../components/TransactionHistoryTable";
import { getReportsData } from "../../../services/libraryService";

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("overdue");
  const [reportData, setReportData] = useState({
    overdueBooks: [],
    issuedByMonth: [],
    history: [],
    transactions: [],
  });

  useEffect(() => {
    const load = async () => {
      const data = await getReportsData();
      setReportData(data);
    };
    load();
  }, []);

  const stats = useMemo(() => {
    const totalTransactions = reportData.transactions.length;
    const overdueCount = reportData.overdueBooks.length;
    const totalFine = reportData.transactions.reduce(
      (sum, tx) => sum + Number(tx.fine || 0),
      0
    );

    return { totalTransactions, overdueCount, totalFine };
  }, [reportData]);

  return (
    <div>
      <PageHeader
        title="Report Dashboard"
        subtitle="Analytics, overdue tables, chart view, and transaction history."
      />

      <div className="stats-grid">
        <StatCard label="Transactions" value={stats.totalTransactions} />
        <StatCard label="Overdue Books" value={stats.overdueCount} tone="rose" />
        <StatCard label="Fine Total" value={`₹${stats.totalFine}`} tone="amber" />
      </div>

      <ReportTabs active={activeTab} onChange={setActiveTab} />

      <div style={{ marginTop: 18 }}>
        {activeTab === "overdue" && <OverdueTable rows={reportData.overdueBooks} />}
        {activeTab === "chart" && <IssuedBooksChart data={reportData.issuedByMonth} />}
        {activeTab === "history" && (
          <TransactionHistoryTable rows={reportData.history} />
        )}
      </div>
    </div>
  );
}
