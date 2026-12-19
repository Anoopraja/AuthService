import { Search, X } from "lucide-react";
import { Input, IconButton } from "../ui";
export default function SearchBar({
  value = "",
  onChange,
  placeholder = "Search…",
  label = "Search",
  className,
}) {
  return (
    <Input
      className={className}
      type="search"
      aria-label={label}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      icon={Search}
      action={
        value && (
          <IconButton
            icon={X}
            label="Clear search"
            variant="ghost"
            size="sm"
            onClick={() => onChange?.("")}
          />
        )
      }
    />
  );
}
