import { ChevronRight } from "lucide-react";
export default function Breadcrumb({ items = [], LinkComponent = "a" }) {
  return (
    <nav aria-label="Breadcrumb" className="au-breadcrumb">
      <ol>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.id || item.label}>
              {i > 0 && <ChevronRight size={13} aria-hidden="true" />}
              {last ? (
                <span aria-current="page">{item.label}</span>
              ) : item.onClick ? (
                <button type="button" onClick={item.onClick}>
                  {item.label}
                </button>
              ) : item.href ? (
                <LinkComponent
                  {...(LinkComponent === "a"
                    ? { href: item.href }
                    : { to: item.href })}
                >
                  {item.label}
                </LinkComponent>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
