import { Sun, Moon, Monitor, ChevronRight } from "lucide-react";
import { useTheme } from "../../context/ThemeContext.jsx";
import { Link } from "react-router-dom";
// ==================== Theme Configuration ====================

const themeOptions = [
  { value: "light", icon: Sun, label: "Light" },
  { value: "dark", icon: Moon, label: "Dark" },
  { value: "system", icon: Monitor, label: "System" },
];

// ==================== Brand ====================

export function Brand() {
  return (
    <div className="brand">
      <Link to="/" className="brand-mark">
        <img
          className="brand-icon"
          src="/Symbol.jpg"
          alt="Auth Console Logo"
        />
      </Link>

      <span>
        Auth<span className="brand-accent">Console</span>
      </span>
    </div>
  );
}

// ==================== Theme Toggle ====================

export function ThemeToggle() {
  const { resolved, setTheme } = useTheme();

  const isDark = resolved === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const tooltip = `Switch to ${nextTheme} theme`;

  const handleThemeToggle = () => {
    setTheme(nextTheme);
  };

  return (
    <button
      type="button"
      className="icon-btn"
      title={tooltip}
      aria-label={tooltip}
      onClick={handleThemeToggle}
    >
      {isDark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}

// ==================== Theme Options ====================

export function ThemeOptions() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-options">
      {themeOptions.map(({ value, icon: Icon, label }) => {
        const isSelected = theme === value;

        return (
          <button
            key={value}
            type="button"
            aria-pressed={isSelected}
            className={`theme-choice ${isSelected ? "selected" : ""}`}
            onClick={() => setTheme(value)}
          >
            <div className={`theme-swatch ${value}`}>
              <i />
              <i />
              <i />
            </div>

            <span>
              <Icon size={16} />
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ==================== Page Header ====================

export function PageHeader({ title, description, action, eyebrow }) {
  return (
    <header className="page-head">
      <div>
        {eyebrow && (
          <div className="eyebrow">{eyebrow}</div>
        )}

        <h1>{title}</h1>

        {description && <p>{description}</p>}
      </div>

      {action}
    </header>
  );
}

// ==================== Breadcrumbs ====================

export function Crumb({ project, page }) {
  return (
    <div className="breadcrumbs">
      <span>Projects</span>

      <ChevronRight size={14} />

      <span>{project}</span>

      {page && (
        <>
          <ChevronRight size={14} />
          <strong>{page}</strong>
        </>
      )}
    </div>
  );
}