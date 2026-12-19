import { ShieldCheck, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { IconButton } from "../ui";
import { cn } from "../../utils/cn";
export default function Sidebar({
  brand = "Accessly",
  groups = [],
  active,
  onNavigate,
  collapsed = false,
  onToggle,
  mobile = false,
  onClose,
  projectSwitcher,
  footer,
  LinkComponent = "a",
}) {
  return (
    <aside
      className={cn(
        "au-sidebar",
        collapsed && "au-sidebar--collapsed",
        mobile && "au-sidebar--mobile",
      )}
      aria-label="Main sidebar"
    >
      <div className="au-brand">
        <span className="au-brand-mark">
          <ShieldCheck size={23} strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span className="au-brand-name">{brand}</span>
        {onClose && (
          <IconButton
            className="au-sidebar-mobile-close"
            icon={X}
            label="Close navigation"
            variant="ghost"
            onClick={onClose}
          />
        )}
      </div>
      {projectSwitcher && (
        <div className="au-sidebar-project">{projectSwitcher}</div>
      )}
      <nav className="au-navigation" aria-label="Main navigation">
        {groups.map((group) => (
          <div className="au-navigation-group" key={group.label}>
            <div className="au-navigation-group-label">{group.label}</div>
            {group.items.map((item) => {
              const Icon = item.icon,
                selected = active === item.id;
              const contents = (
                <>
                  {Icon && (
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span className="au-navigation-label">{item.label}</span>
                  {item.badge && <small>{item.badge}</small>}
                </>
              );
              const props = {
                className: cn(
                  "au-navigation-item",
                  selected && "au-navigation-item--active",
                ),
                "aria-current": selected ? "page" : undefined,
                "aria-label": item.label,
                title: collapsed ? item.label : undefined,
                onClick: () => {
                  onNavigate?.(item.id);
                  onClose?.();
                },
              };
              return item.href ? (
                <LinkComponent
                  key={item.id}
                  {...props}
                  {...(LinkComponent === "a"
                    ? { href: item.href }
                    : { to: item.href })}
                >
                  {contents}
                </LinkComponent>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  {...props}
                  disabled={item.disabled}
                >
                  {contents}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="au-sidebar-bottom">
        {footer && <div className="au-sidebar-footer">{footer}</div>}
        {onToggle && (
          <button
            type="button"
            className="au-collapse"
            onClick={onToggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
            <span>{collapsed ? "Expand" : "Collapse sidebar"}</span>
          </button>
        )}
      </div>
    </aside>
  );
}
