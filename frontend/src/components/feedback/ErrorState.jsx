import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "../ui";
import EmptyState from "./EmptyState";
export default function ErrorState({
  title = "Something went wrong",
  description = "Please try again.",
  onRetry,
}) {
  return (
    <EmptyState
      icon={AlertCircle}
      title={title}
      description={description}
      action={
        onRetry && (
          <Button variant="secondary" icon={RotateCcw} onClick={onRetry}>
            Try again
          </Button>
        )
      }
    />
  );
}
