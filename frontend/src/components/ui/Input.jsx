import { forwardRef, useId } from "react";
import { cn } from "../../utils/cn";
const Input = forwardRef(function Input(
  { label, hint, error, icon: Icon, action, className, id, required, ...props },
  ref,
) {
  const generated = useId();
  const fieldId = id || generated;
  const descriptionId = error || hint ? fieldId + "-description" : undefined;
  return (
    <div className={cn("au-field", className)}>
      {label && (
        <label htmlFor={fieldId}>
          {label}
          {required && (
            <span aria-hidden="true" className="au-required">
              {" "}
              *
            </span>
          )}
        </label>
      )}
      <div className={cn("au-input-wrap", error && "au-invalid")}>
        {Icon && (
          <Icon size={17} aria-hidden="true" className="au-field-icon" />
        )}
        <input
          ref={ref}
          id={fieldId}
          {...props}
          required={required}
          aria-invalid={!!error}
          aria-describedby={
            [props["aria-describedby"], descriptionId]
              .filter(Boolean)
              .join(" ") || undefined
          }
        />
        {action}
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
export default Input;
