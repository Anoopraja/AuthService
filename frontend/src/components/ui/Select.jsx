import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";
const Select = forwardRef(function Select(
  {
    label,
    options = [],
    placeholder,
    error,
    hint,
    className,
    id,
    required,
    ...props
  },
  ref,
) {
  const generated = useId(),
    fieldId = id || generated,
    descriptionId = error || hint ? fieldId + "-description" : undefined;
  return (
    <div className={cn("au-field", className)}>
      {label && (
        <label htmlFor={fieldId}>
          {label}
          {required && <span className="au-required"> *</span>}
        </label>
      )}
      <div className={cn("au-select-wrap", error && "au-invalid")}>
        <select
          ref={ref}
          id={fieldId}
          required={required}
          {...props}
          aria-invalid={!!error}
          aria-describedby={
            [props["aria-describedby"], descriptionId]
              .filter(Boolean)
              .join(" ") || undefined
          }
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) =>
            typeof option === "string" ? (
              <option key={option} value={option}>
                {option}
              </option>
            ) : (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ),
          )}
        </select>
        <ChevronDown size={15} aria-hidden="true" />
      </div>
      {(error || hint) && (
        <div
          id={descriptionId}
          className={error ? "au-field-error" : "au-hint"}
          role={error ? "alert" : undefined}
        >
          {error || hint}
        </div>
      )}
    </div>
  );
});
export default Select;
