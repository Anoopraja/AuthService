import { cn } from "../../utils/cn";
export default function Badge({
  variant = "neutral",
  dot = false,
  children,
  className,
  ...props
}) {
  return (
    <span
      {...props}
      className={cn("au-badge", "au-badge--" + variant, className)}
    >
      {dot && <i aria-hidden="true" />}
      {children}
    </span>
  );
}
