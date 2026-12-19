import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import IconButton from "./IconButton";
import { cn } from "../../utils/cn";
export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  closeOnBackdrop = true,
}) {
  const ref = useRef(null),
    id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={cn("au-modal", "au-modal--" + size)}
      aria-labelledby={id + "-title"}
      aria-describedby={description ? id + "-description" : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (closeOnBackdrop && event.target === ref.current) {
          const r = ref.current.getBoundingClientRect();
          if (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
          )
            onClose?.();
        }
      }}
    >
      <div className="au-modal-header">
        <div>
          <h2 id={id + "-title"}>{title}</h2>
          {description && <p id={id + "-description"}>{description}</p>}
        </div>
        <IconButton
          icon={X}
          label="Close dialog"
          variant="ghost"
          onClick={onClose}
        />
      </div>
      <div className="au-modal-body">{children}</div>
      {footer && <div className="au-modal-footer">{footer}</div>}
    </dialog>
  );
}
