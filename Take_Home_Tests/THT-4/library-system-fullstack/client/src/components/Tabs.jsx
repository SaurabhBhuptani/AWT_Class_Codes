import React from "react";
export function Tabs({ tabs = [], active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={`tab-btn ${tab.value === active ? 'active' : ''}`.trim()}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
