import React from "react";
export function Badge({ children, tone = 'default' }) {
  return <span className={`badge ${tone}`.trim()}>{children}</span>;
}