import { forwardRef, useId } from "react";
import { cn } from "../../utils/cn";
const Checkbox = forwardRef(function Checkbox(
  { label, description, id, className, ...props },
  ref,
) {
  const generated = useId(),
    fieldId = id || generated;
  return (
    <label className={cn("au-checkbox", className)} htmlFor={fieldId}>
      <input
        ref={ref}
        type="checkbox"
        id={fieldId}
        {...props}
        aria-describedby={description ? fieldId + "-description" : undefined}
      />
      {(label || description) && (
        <span>
          {label}
          {description && (
            <small id={fieldId + "-description"}>{description}</small>
          )}
        </span>
      )}
    </label>
  );
});
export default Checkbox;
