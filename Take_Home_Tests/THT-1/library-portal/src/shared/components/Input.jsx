import React, { forwardRef } from "react";

const Input = forwardRef(function Input(
  { label, error, className = "", ...props },
  ref
) {
  return (
    <label className={`field ${className}`.trim()}>
      {label && <span className="field-label">{label}</span>}
      <input ref={ref} className="text-input" {...props} />
      {error && <p className="field-error">{error}</p>}
    </label>
  );
});

export default Input;
