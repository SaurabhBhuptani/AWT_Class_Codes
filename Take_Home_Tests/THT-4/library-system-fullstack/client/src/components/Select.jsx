import React from "react";
export function Select({ label, error, options = [], className = '', children, ...props }) {
  return (
    <label className={`field ${className}`.trim()}>
      {label ? <span className="field-label">{label}</span> : null}
      <select className="select-input" {...props}>
        {children ? children : options.map((option) => {
          const value = typeof option === 'string' ? option : option.value;
          const labelText = typeof option === 'string' ? option : option.label;
          return <option key={value} value={value}>{labelText}</option>;
        })}
      </select>
      {error ? <p className="field-error">{error}</p> : null}
    </label>
  );
}
