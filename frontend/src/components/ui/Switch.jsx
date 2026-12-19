import { useId } from "react";
import { cn } from "../../utils/cn";
export default function Switch({
  checked = false,
  onChange,
  label,
  description,
  disabled,
  className,
}) {
  const id = useId();
  return (
    <div className={cn("au-switch-row", className)}>
      <div className="au-switch-label">
        <label id={id + "-label"} htmlFor={id}>
          {label}
        </label>
        {description && <small id={id + "-description"}>{description}</small>}
      </div>
      <button
        type="button"
        role="switch"
        id={id}
        aria-checked={checked}
        aria-labelledby={id + "-label"}
        aria-describedby={description ? id + "-description" : undefined}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className="au-switch"
      >
        <span />
      </button>
    </div>
  );
}
