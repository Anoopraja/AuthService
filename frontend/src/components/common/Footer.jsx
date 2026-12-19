export default function Footer({
  brand = "Accessly",
  year = new Date().getFullYear(),
  links = [],
}) {
  return (
    <footer className="au-footer">
      <span>
        © {year} {brand}
      </span>
      <div>
        {links.map((link) =>
          link.onClick ? (
            <button key={link.label} type="button" onClick={link.onClick}>
              {link.label}
            </button>
          ) : (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ),
        )}
      </div>
    </footer>
  );
}
