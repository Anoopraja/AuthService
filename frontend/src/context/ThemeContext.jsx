import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

// ==================== Theme Context ====================

const ThemeContext = createContext(null);

// ==================== Theme Configuration ====================

const VALID_THEMES = ["light", "dark", "system"];
const STORAGE_KEY = "auth-console.theme";
const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";

// ==================== Initial Theme ====================

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    return VALID_THEMES.includes(savedTheme)
      ? savedTheme
      : "system";
  } catch {
    return "system";
  }
}

// ==================== Theme Provider ====================

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia(SYSTEM_THEME_QUERY).matches
  );

  // Resolve the active theme
  const resolved =
    theme === "system"
      ? systemDark
        ? "dark"
        : "light"
      : theme;

  // ==================== System Theme Listener ====================

  useEffect(() => {
    const media = window.matchMedia(SYSTEM_THEME_QUERY);

    const handleSystemThemeChange = (event) => {
      setSystemDark(event.matches);
    };

    media.addEventListener("change", handleSystemThemeChange);

    // Cleanup event listener
    return () => {
      media.removeEventListener("change", handleSystemThemeChange);
    };
  }, []);

  // ==================== Apply and Persist Theme ====================

  useEffect(() => {
    const root = document.documentElement;

    // Apply theme to the document
    root.dataset.theme = resolved;
    root.style.colorScheme = resolved;

    // Save user preference
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme remains functional if localStorage is unavailable.
    }
  }, [theme, resolved]);

  // ==================== Context Value ====================

  const contextValue = {
    theme,
    setTheme,
    resolved,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

// ==================== Custom Theme Hook ====================

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}