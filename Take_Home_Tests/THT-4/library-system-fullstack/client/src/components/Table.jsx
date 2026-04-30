import React from "react";
export function Table({ columns = [], data = [], renderRow, emptyText = 'No records found' }) {
  if (!data.length) return <div className="empty-state">{emptyText}</div>;
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((c) => <th key={c.label}>{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => <tr key={row.id || idx}>{renderRow(row, idx)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}
