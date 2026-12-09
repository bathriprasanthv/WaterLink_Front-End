export function Table({
  columns = [],
  data = [],
  keyField = 'id',
  onRowClick,
  emptyText = 'No records found.',
  stickyHeader = true,
  className = '',
}) {
  return (
    <div className={`w-full overflow-x-auto rounded-2xl border border-surface-border bg-surface-card shadow-soft ${className}`}>
      <table className="w-full text-left border-collapse text-sm">
        <thead className={stickyHeader ? 'sticky top-0 z-10' : ''}>
          <tr className="border-b border-surface-border bg-surface-muted/90 backdrop-blur-sm h-12">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 font-semibold text-xs uppercase tracking-wider text-ink-secondary whitespace-nowrap ${col.headerClassName || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                className="px-4 py-10 text-center text-sm text-ink-muted"
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={row[keyField] || idx}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={`h-14 odd:bg-surface-card even:bg-surface-muted/20 ${
                  onRowClick
                    ? 'cursor-pointer hover:bg-aqua-50/50 dark:hover:bg-aqua-950/30'
                    : 'hover:bg-surface-muted/40'
                } transition-colors duration-fast`}
              >
                {columns.map((col) => (
                  <td key={col.key} className={`px-4 py-3.5 text-ink align-middle ${col.cellClassName || ''}`}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
