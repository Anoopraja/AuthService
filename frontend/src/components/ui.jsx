import { useEffect, useRef, useId } from "react";
import { X, LoaderCircle } from "lucide-react";
import { initials } from "../utils/format.js";

// ==================== Button ====================

export function Button({
  children,
  variant = "primary",
  busy = false,
  disabled,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`}
      disabled={disabled || busy}
      {...props}
    >
      {busy && <LoaderCircle className="spin" size={16} />}

      {children}
    </button>
  );
}

// ==================== Field ====================

export function Field({ label, children, hint }) {
  return (
    <label className="field">
      <span>{label}</span>

      {children}

      {hint && <small>{hint}</small>}
    </label>
  );
}

// ==================== Badge ====================

export function Badge({ children, tone = "neutral" }) {
  return (
    <span className={`badge badge-${tone}`}>
      <i />
      {children}
    </span>
  );
}

// ==================== Avatar ====================

export function Avatar({ name, size = "" }) {
  return (
    <span
      className={`avatar ${size}`}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

// ==================== Modal ====================

export function Modal({
  title,
  description,
  children,
  onClose,
  busy = false,
}) {
  const ref = useRef(null);
  const titleId = useId();

  // Open dialog and restore focus on unmount
  useEffect(() => {
    const dialog = ref.current;
    const activeElement = document.activeElement;

    dialog.showModal();

    return () => {
      dialog.close();
      activeElement?.focus?.();
    };
  }, []);

  // Handle Escape key
  const handleCancel = (event) => {
    event.preventDefault();

    if (!busy) {
      onClose();
    }
  };

  // Handle backdrop click
  const handleBackdropClick = (event) => {
    if (event.target === ref.current && !busy) {
      onClose();
    }
  };

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className="modal-body">

        {/* Modal Header */}
        <div className="modal-head">
          <div>
            <h2 id={titleId}>{title}</h2>

            {description && <p>{description}</p>}
          </div>

          <button
            type="button"
            className="icon-btn"
            aria-label="Close dialog"
            disabled={busy}
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>

        {/* Modal Content */}
        {children}
      </div>
    </dialog>
  );
}

// ==================== Search ====================

export function Search({
  value,
  onChange,
  placeholder = "Search…",
}) {
  const handleChange = (event) => {
    onChange(event.target.value);
  };

  return (
    <input
      type="search"
      aria-label={placeholder}
      placeholder={placeholder}
      className="search-input"
      value={value}
      onChange={handleChange}
    />
  );
}