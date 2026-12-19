import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Alert } from "../ui";
const Context = createContext(null);
export function useToast() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useToast requires ToastProvider");
  return ctx;
}
export default function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const next = useRef(0),
    timers = useRef(new Map());
  const dismiss = useCallback((id) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setItems((old) => old.filter((item) => item.id !== id));
  }, []);
  const toast = useCallback(
    ({ title, message, variant = "success", duration = 4500 }) => {
      const id = ++next.current;
      setItems((old) => [...old, { id, title, message, variant }]);
      if (duration > 0)
        timers.current.set(
          id,
          setTimeout(() => dismiss(id), duration),
        );
      return id;
    },
    [dismiss],
  );
  useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach(clearTimeout);
      map.clear();
    };
  }, []);
  return (
    <Context.Provider value={{ toast, dismiss }}>
      {children}
      <div className="au-toast-stack">
        {items.map((item) => (
          <Alert
            key={item.id}
            variant={item.variant}
            title={item.title}
            onDismiss={() => dismiss(item.id)}
          >
            {item.message}
          </Alert>
        ))}
      </div>
    </Context.Provider>
  );
}
