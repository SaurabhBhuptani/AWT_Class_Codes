import React from "react";
export function StatCard({ label, value, tone = 'cyan' }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className={`stat-value ${tone}`.trim()}>{value}</div>
    </div>
  );
}
