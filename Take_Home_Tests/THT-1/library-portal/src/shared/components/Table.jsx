export default function Table({
  columns = [],
  data = [],
  renderRow,
  emptyText = "No records found",
}) {
  if (!data.length) {
    return <div className="empty-state">{emptyText}</div>;
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.id || index}>{renderRow(row, index)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
