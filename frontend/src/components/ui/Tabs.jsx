import { useRef } from "react";
import { cn } from "../../utils/cn";
export default function Tabs({
  items = [],
  value,
  onChange,
  label = "Filter",
  className,
}) {
  const refs = useRef([]);
  const selected = items.findIndex((item) => item.value === value);
  return (
    <div
      className={cn("au-tabs", className)}
      role="group"
      aria-label={label}
      onKeyDown={(e) => {
        if (
          !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) ||
          !items.length
        )
          return;
        e.preventDefault();
        const focusIndex = refs.current.indexOf(document.activeElement);
        const start = focusIndex < 0 ? Math.max(selected, 0) : focusIndex;
        const next =
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? items.length - 1
              : (start + (e.key === "ArrowRight" ? 1 : -1) + items.length) %
                items.length;
        refs.current[next]?.focus();
      }}
    >
      {items.map((item, i) => (
        <button
          ref={(el) => {
            refs.current[i] = el;
          }}
          key={item.value}
          type="button"
          aria-pressed={item.value === value}
          onClick={() => onChange?.(item.value)}
          className={cn("au-tab", item.value === value && "au-tab--active")}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
