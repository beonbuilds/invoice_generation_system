import React from "react";

export default function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  as = "input",
  min,
  step,
  placeholder,
}) {
  const Input = as;

  return (
    <label className="field">
      <span>{label}</span>
      <Input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        min={min}
        step={step}
        placeholder={placeholder}
        rows={as === "textarea" ? 3 : undefined}
        aria-invalid={Boolean(error)}
      />
      {error ? <small>{error}</small> : null}
    </label>
  );
}
