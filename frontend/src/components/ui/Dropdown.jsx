import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";
import Button from "./Button";
import { cn } from "../../utils/cn";
export default function Dropdown({
  label = "Options",
  trigger,
  items = [],
  align = "end",
  className,
}) {
  const [open, setOpen] = useState(false),
    [position, setPosition] = useState(null);
  const ref = useRef(null),
    buttonRef = useRef(null),
    panelRef = useRef(null),
    id = useId();
  function close(restoreFocus = false) {
    setOpen(false);
    setPosition(null);
    if (restoreFocus) buttonRef.current?.focus();
  }
  useLayoutEffect(() => {
    if (!open) return;
    const button = buttonRef.current,
      panel = panelRef.current;
    if (!button || !panel) return;
    function place() {
      const rect = button.getBoundingClientRect();
      const width = Math.min(
        Math.max(170, panel.scrollWidth, rect.width),
        window.innerWidth - 24,
        300,
      );
      const below = window.innerHeight - rect.bottom - 14,
        above = rect.top - 14;
      const upwards =
        below < Math.min(panel.scrollHeight, 240) && above > below;
      const maxHeight = Math.max(
        50,
        Math.min(window.innerHeight * 0.5, upwards ? above : below),
      );
      const left = Math.max(
        12,
        Math.min(
          align === "end" ? rect.right - width : rect.left,
          window.innerWidth - width - 12,
        ),
      );
      const top = upwards
        ? Math.max(8, rect.top - Math.min(panel.scrollHeight, maxHeight) - 6)
        : rect.bottom + 6;
      setPosition({ left, top, width, maxHeight, visibility: "visible" });
    }
    place();
    // Focus the first available item so keyboard navigation also works in portals.
    const frame = requestAnimationFrame(() =>
      panel
        .querySelector("button:not(:disabled)")
        ?.focus({ preventScroll: true }),
    );
    window.addEventListener("resize", place);
    document.addEventListener("scroll", place, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
      document.removeEventListener("scroll", place, true);
    };
  }, [open, align]);
  useEffect(() => {
    if (!open) return;
    function outside(event) {
      if (
        !ref.current?.contains(event.target) &&
        !panelRef.current?.contains(event.target)
      )
        close();
    }
    function focusOutside(event) {
      if (
        !ref.current?.contains(event.target) &&
        !panelRef.current?.contains(event.target)
      )
        close();
    }
    function escape(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close(true);
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", focusOutside);
    document.addEventListener("keydown", escape, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", focusOutside);
      document.removeEventListener("keydown", escape, true);
    };
  }, [open]);
  const target = open
    ? buttonRef.current?.closest("dialog") || document.body
    : null;
  return (
    <div ref={ref} className={cn("au-dropdown", className)}>
      <Button
        ref={buttonRef}
        variant="secondary"
        aria-label={typeof label === "string" ? label : undefined}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        endIcon={trigger ? undefined : ChevronDown}
      >
        {trigger || label}
      </Button>
      {open &&
        target &&
        createPortal(
          <div
            ref={panelRef}
            id={id}
            className="au-dropdown-panel au-dropdown-portal"
            style={position || { top: 0, left: 0, visibility: "hidden" }}
            onKeyDown={(e) => {
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key))
                return;
              const buttons = [
                ...panelRef.current.querySelectorAll("button:not(:disabled)"),
              ];
              if (!buttons.length) return;
              e.preventDefault();
              const active = buttons.indexOf(document.activeElement);
              const next =
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? buttons.length - 1
                    : (active +
                        (e.key === "ArrowDown" ? 1 : -1) +
                        buttons.length) %
                      buttons.length;
              buttons[next]?.focus();
            }}
          >
            {items.map((item, index) =>
              item.separator ? (
                <hr key={item.id || index} />
              ) : (
                <button
                  key={item.id || index}
                  type="button"
                  disabled={item.disabled}
                  className={cn(
                    "au-dropdown-item",
                    item.danger && "au-danger-text",
                  )}
                  onClick={() => {
                    close(true);
                    item.onClick?.();
                  }}
                >
                  {item.icon && <item.icon size={15} aria-hidden="true" />}
                  <span>{item.label}</span>
                  {item.trailing}
                </button>
              ),
            )}
          </div>,
          target,
        )}
    </div>
  );
}
