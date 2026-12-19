import { cn } from "../../utils/cn";
export default function Progress({
  value = 0,
  max = 100,
  label = "Progress",
  variant = "primary",
  showValue = false,
}) {
  const percentage = Math.max(
    0,
    Math.min(100, (value / Math.max(max, 1)) * 100 || 0),
  );
  return (
    <div className="au-progress-wrap">
      {showValue && (
        <div className="au-progress-label">
          <span>{label}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div
        className={cn("au-progress", "au-progress--" + variant)}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percentage)}
      >
        <span style={{ width: percentage + "%" }} />
      </div>
    </div>
  );
}
