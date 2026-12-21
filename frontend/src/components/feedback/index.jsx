import { AlertCircle, FolderOpen, LoaderCircle } from "lucide-react";
import { Button } from "../ui/index.jsx";

// ==================== Loader ====================

export function Loader({ label = "Loading…" }) {
  return (
    <div className="state" role="status">
      <LoaderCircle size={25} className="spin" />
      <span>{label}</span>
    </div>
  );
}

// ==================== Error State ====================

export function ErrorState({ message, retry }) {
  return (
    <div className="state" role="alert">
      <AlertCircle size={26} />

      <p>{message}</p>

      {retry && (
        <Button variant="secondary" onClick={retry}>
          Try again
        </Button>
      )}
    </div>
  );
}

// ==================== Empty State ====================

export function EmptyState({
  title,
  description,
  action,
  icon: Icon = FolderOpen,
}) {
  return (
    <div className="state">
      <span className="empty-icon">
        <Icon size={24} />
      </span>

      <h3>{title}</h3>

      {description && <p>{description}</p>}

      {action}
    </div>
  );
}

// ==================== Form Error ====================

export function FormError({ message }) {
  if (!message) return null;

  return (
    <div className="form-error" role="alert">
      <AlertCircle size={16} />
      <span>{message}</span>
    </div>
  );
}

// ==================== Resource Handler ====================

export function Resource({ resource, children }) {
  const { loading, error, reload, data } = resource;

  // Loading state
  if (loading) {
    return <Loader />;
  }

  // Error state
  if (error) {
    return (
      <ErrorState
        message={error}
        retry={reload}
      />
    );
  }

  // Success state
  return children(data);
}