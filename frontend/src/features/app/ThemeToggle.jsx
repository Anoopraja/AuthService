import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { IconButton } from "../../components/ui";

export default function ThemeToggle({ className }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const next = theme === "dark" ? "light" : "dark";

  function toggle() {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage blocked */ }
    setTheme(next);
  }

  return <IconButton className={className} icon={next === "dark" ? Moon : Sun} label={`Switch to ${next} theme`} onClick={toggle} />;
}
