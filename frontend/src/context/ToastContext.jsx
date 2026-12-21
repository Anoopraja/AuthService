import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import { CheckCircle2, X, AlertCircle } from "lucide-react";

// ==================== Toast Context ====================

const ToastContext = createContext(null);

// ==================== Toast Configuration ====================

const TOAST_DURATION = 5000;

// ==================== Toast Provider ====================

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  // ==================== Show Toast ====================

  const showToast = useCallback((message, error = false) => {
    setToast({ message, error });
  }, []);

  // ==================== Dismiss Toast ====================

  const dismissToast = () => {
    setToast(null);
  };

  // ==================== Automatic Dismissal ====================

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => {
      setToast(null);
    }, TOAST_DURATION);

    // Cleanup timeout
    return () => {
      clearTimeout(timeout);
    };
  }, [toast]);

  // ==================== Provider ====================

  return (
    <ToastContext.Provider value={showToast}>
      {children}

      {/* Toast Notification */}
      {toast && (
        <div
          className="toast"
          role={toast.error ? "alert" : "status"}
        >
          {/* Notification Icon */}
          {toast.error ? (
            <AlertCircle size={19} />
          ) : (
            <CheckCircle2 size={19} />
          )}

          {/* Notification Message */}
          <span>{toast.message}</span>

          {/* Dismiss Button */}
          <button
            type="button"
            className="icon-btn"
            onClick={dismissToast}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}

// ==================== Custom Toast Hook ====================

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return context;
}