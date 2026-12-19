import { forwardRef, useId } from "react";
import { cn } from "../../utils/cn";
const Textarea = forwardRef(function Textarea(
  { label, error, hint, id, className, rows = 4, required, ...props },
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
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        {...props}
        required={required}
        aria-invalid={!!error}
        aria-describedby={
          [props["aria-describedby"], descriptionId]
            .filter(Boolean)
            .join(" ") || undefined
        }
        className={cn("au-textarea", error && "au-invalid")}
      />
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
export default Textarea;
