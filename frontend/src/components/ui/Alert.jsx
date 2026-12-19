import { AlertTriangle, CheckCircle2, Info, XCircle, X } from "lucide-react";
import IconButton from "./IconButton";
import { cn } from "../../utils/cn";
const icons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
};
export default function Alert({
  variant = "info",
  title,
  children,
  onDismiss,
}) {
  const Icon = icons[variant] || Info;
  return (
    <div
      className={cn("au-alert", "au-alert--" + variant)}
      role={variant === "danger" ? "alert" : "status"}
    >
      <Icon size={18} aria-hidden="true" />
      <div>
        {title && <strong>{title}</strong>}
        {children && <p>{children}</p>}
      </div>
      {onDismiss && (
        <IconButton
          label="Dismiss message"
          icon={X}
          variant="ghost"
          size="sm"
          onClick={onDismiss}
        />
      )}
    </div>
  );
}
