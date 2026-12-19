import { forwardRef } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "../../utils/cn";
const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    icon: Icon,
    endIcon: EndIcon,
    loading = false,
    disabled,
    children,
    className,
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "au-button",
        "au-button--" + variant,
        "au-button--" + size,
        className,
      )}
    >
      {loading ? (
        <LoaderCircle className="au-spin" size={16} aria-hidden="true" />
      ) : (
        Icon && <Icon size={16} aria-hidden="true" />
      )}
      {children}
      {EndIcon && !loading && <EndIcon size={15} aria-hidden="true" />}
    </button>
  );
});
export default Button;
