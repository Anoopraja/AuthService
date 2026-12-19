import Button from "./Button";
import { cn } from "../../utils/cn";
export default function IconButton({
  icon,
  label,
  className,
  variant = "secondary",
  size = "md",
  ...props
}) {
  return (
    <Button
      {...props}
      icon={icon}
      variant={variant}
      size={size}
      aria-label={label}
      title={label}
      className={cn("au-icon-button", className)}
    />
  );
}
