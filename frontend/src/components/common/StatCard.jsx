import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card } from "../ui";
import { cn } from "../../utils/cn";
export default function StatCard({
  label,
  value,
  icon: Icon,
  change,
  direction = "up",
  note,
  tone = "positive",
}) {
  return (
    <Card className="au-stat-card">
      <div className="au-stat-label">
        <span>{label}</span>
        {Icon && (
          <span className="au-stat-icon">
            <Icon size={18} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="au-stat-value">{value}</div>
      <div className="au-stat-note">
        {change && (
          <span className={cn("au-stat-change", "au-stat-change--" + tone)}>
            {direction === "up" ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}
            {change}
          </span>
        )}
        {note && <span>{note}</span>}
      </div>
    </Card>
  );
}
