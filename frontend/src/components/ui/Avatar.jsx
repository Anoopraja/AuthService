import { useState } from "react";
import { cn } from "../../utils/cn";
export default function Avatar({
  name = "User",
  src,
  size = "md",
  className,
  ...props
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const initials =
    String(name)
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join("") || "?";
  return (
    <span
      {...props}
      className={cn("au-avatar", "au-avatar--" + size, className)}
      aria-hidden="true"
    >
      {src && failedSrc !== src ? (
        <img alt="" src={src} onError={() => setFailedSrc(src)} />
      ) : (
        initials
      )}
    </span>
  );
}
