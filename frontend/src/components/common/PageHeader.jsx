import { cn } from "../../utils/cn";
export default function PageHeader({
  title,
  description,
  actions,
  breadcrumb,
  className,
}) {
  return (
    <header className={cn("au-page-header", className)}>
      {breadcrumb}
      <div className="au-page-header-main">
        <div>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {actions && <div className="au-page-actions">{actions}</div>}
      </div>
    </header>
  );
}
