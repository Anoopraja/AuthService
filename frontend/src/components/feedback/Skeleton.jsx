import { cn } from "../../utils/cn";
export default function Skeleton({
  width = "100%",
  height = 18,
  className,
  rounded = false,
}) {
  return (
    <div
      className={cn("au-skeleton", rounded && "au-skeleton--round", className)}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}
