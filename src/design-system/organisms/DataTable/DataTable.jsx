import Icon from '../../atoms/Icon/Icon'
import VisuallyHidden from '../../atoms/VisuallyHidden/VisuallyHidden'
import { cx } from '../../utils/cx'
import './DataTable.css'

const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, label'

const ARIA_SORT = {
  asc: 'ascending',
  desc: 'descending',
}

function HeaderCell({ column, sort, onSortChange }) {
  const isSorted = sort?.key === column.key
  const className = cx('ds-table__header', column.compact && 'ds-table__cell--compact')

  if (!column.sortable) {
    return (
      <th scope="col" className={className}>
        {column.hideHeader ? <VisuallyHidden>{column.header}</VisuallyHidden> : column.header}
      </th>
    )
  }

  return (
    <th scope="col" className={className} aria-sort={isSorted ? ARIA_SORT[sort.direction] : undefined}>
      <button type="button" className="ds-table__sort" onClick={() => onSortChange(column.key)}>
        {column.header}
        {isSorted && <Icon name={sort.direction === 'asc' ? 'chevron-up' : 'chevron-down'} size="sm" />}
      </button>
    </th>
  )
}

function DataTable({ columns, rows, getRowKey, sort, onSortChange, onRowClick, caption, emptyMessage = 'Немає даних' }) {
  const handleRowClick = (event, row) => {
    if (event.target.closest(INTERACTIVE_SELECTOR)) return
    onRowClick(row)
  }

  return (
    <div className="ds-table-wrapper">
      <table className="ds-table">
        {caption && <VisuallyHidden as="caption">{caption}</VisuallyHidden>}
        <colgroup>
          {columns.map((column) => (
            <col key={column.key} style={column.width ? { width: column.width } : undefined} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map((column) => (
              <HeaderCell key={column.key} column={column} sort={sort} onSortChange={onSortChange} />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={getRowKey(row)}
              className={cx('ds-table__row', onRowClick && 'ds-table__row--clickable')}
              onClick={onRowClick ? (event) => handleRowClick(event, row) : undefined}
            >
              {columns.map((column) => (
                <td key={column.key} className={cx('ds-table__cell', column.compact && 'ds-table__cell--compact')}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="ds-table__cell ds-table__empty">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
