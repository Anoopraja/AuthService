import { cn } from "../../utils/cn";
export default function Card({
  title,
  description,
  action,
  footer,
  children,
  className,
  as: Tag = "section",
  ...props
}) {
  return (
    <Tag {...props} className={cn("au-card", className)}>
      {(title || description || action) && (
        <header className="au-card-header">
          <div>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
          {action && <div className="au-card-action">{action}</div>}
        </header>
      )}
      <div className="au-card-body">{children}</div>
      {footer && <footer className="au-card-footer">{footer}</footer>}
    </Tag>
  );
}
