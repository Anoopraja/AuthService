import { cn } from "../../utils/cn";
export default function Table({
  columns = [],
  rows = [],
  rowKey = "id",
  caption,
  empty = "No results found.",
  className,
}) {
  return (
    <div
      className={cn("au-table-scroll", className)}
      tabIndex={0}
      role="region"
      aria-label={caption || "Scrollable data table"}
    >
      <table className="au-table">
        {caption && <caption className="au-sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                scope="col"
                key={col.key}
                className={col.align === "right" ? "au-right" : undefined}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row) => (
              <tr
                key={typeof rowKey === "function" ? rowKey(row) : row[rowKey]}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={col.align === "right" ? "au-right" : undefined}
                  >
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                className="au-table-empty"
              >
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
