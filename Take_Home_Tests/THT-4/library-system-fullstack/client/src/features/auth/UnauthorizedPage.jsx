import React from "react";
import { Link } from 'react-router-dom';

export function UnauthorizedPage() {
  return (
    <div style={{ padding: 32 }}>
      <h2>Access denied</h2>
      <p>You do not have permission to view this page.</p>
      <Link to="/" style={{ color: 'var(--accent)' }}>Go back home</Link>
    </div>
  );
}
