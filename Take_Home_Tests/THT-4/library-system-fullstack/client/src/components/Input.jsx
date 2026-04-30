import React from "react";
export function Input({ label, error, className = '', ...props }) {
  return (
    <label className={`field ${className}`.trim()}>
      {label ? <span className="field-label">{label}</span> : null}
      <input className="text-input" {...props} />
      {error ? <p className="field-error">{error}</p> : null}
    </label>
  );
}
