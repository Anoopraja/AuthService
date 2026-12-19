import { useId } from "react";
export default function RadioGroup({
  label,
  name,
  options = [],
  value,
  onChange,
  disabled,
}) {
  const id = useId();
  return (
    <fieldset className="au-radio-group" disabled={disabled}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option.value} className="au-radio">
          <input
            type="radio"
            name={name || id}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange?.(option.value)}
            disabled={option.disabled}
          />
          <span>
            {option.label}
            {option.description && <small>{option.description}</small>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
