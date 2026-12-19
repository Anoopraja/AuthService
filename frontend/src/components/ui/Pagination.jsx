import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "./Button";
import IconButton from "./IconButton";
export default function Pagination({
  page = 1,
  total = 0,
  pageSize = 10,
  onChange,
}) {
  const limit = Math.max(1, pageSize);
  const last = Math.max(1, Math.ceil(total / limit));
  const current = Math.min(Math.max(page, 1), last);
  const pages = [
    ...new Set(
      [1, current - 1, current, current + 1, last].filter(
        (n) => n >= 1 && n <= last,
      ),
    ),
  ].sort((a, b) => a - b);
  return (
    <nav className="au-pagination" aria-label="Pagination">
      <span>
        {total ? (current - 1) * limit + 1 : 0}–
        {Math.min(current * limit, total)} of {total} results
      </span>
      <div>
        <IconButton
          icon={ChevronLeft}
          label="Previous page"
          size="sm"
          disabled={current === 1}
          onClick={() => onChange?.(current - 1)}
        />
        {pages.map((n, i) => (
          <span className="au-pagination-item" key={n}>
            {i > 0 && pages[i - 1] < n - 1 && <span aria-hidden="true">…</span>}
            <Button
              size="sm"
              variant={current === n ? "primary" : "ghost"}
              aria-label={"Page " + n}
              aria-current={current === n ? "page" : undefined}
              onClick={() => onChange?.(n)}
            >
              {n}
            </Button>
          </span>
        ))}
        <IconButton
          icon={ChevronRight}
          label="Next page"
          size="sm"
          disabled={current === last}
          onClick={() => onChange?.(current + 1)}
        />
      </div>
    </nav>
  );
}
