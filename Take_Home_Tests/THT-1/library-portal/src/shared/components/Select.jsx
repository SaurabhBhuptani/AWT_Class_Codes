import React, { forwardRef } from "react";

const Select = forwardRef(function Select(
  { label, error, options = [], className = "", children, ...props },
  ref
) {
  return (
    <label className={`field ${className}`.trim()}>
      {label && <span className="field-label">{label}</span>}
      <select ref={ref} className="select-input" {...props}>
        {children
          ? children
          : options.map((option) => {
              const value = typeof option === "string" ? option : option.value;
              const labelText = typeof option === "string" ? option : option.label;
              return (
                <option key={value} value={value}>
                  {labelText}
                </option>
              );
            })}
      </select>
      {error && <p className="field-error">{error}</p>}
    </label>
  );
});

export default Select;
