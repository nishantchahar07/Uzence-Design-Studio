import React, { useState, useMemo, useEffect } from 'react';
import { cn } from '../../utils/cn';

export type DataTableVariant = 'filled' | 'outlined' | 'ghost';
export type DataTableSize = 'small' | 'medium' | 'large';

export interface Column<T = Record<string, unknown>> {
  key: string;
  title: string;
  dataIndex?: keyof T;
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  width?: string | number;
}

export interface DataTableProps<T = Record<string, unknown>> {
  data: T[];
  columns: Column<T>[];
  variant?: DataTableVariant;
  size?: DataTableSize;
  loading?: boolean;
  disabled?: boolean;
  selectable?: boolean;
  multiple?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  emptyText?: string;
  pageSize?: number;
  className?: string;
}

const DataTable = <T,>({
  data,
  columns,
  variant = 'outlined',
  size = 'medium',
  loading = false,
  disabled = false,

  selectable = false,

  multiple = false,

  onRowSelect,
  emptyText = 'No data',
  pageSize,
  className,
}: DataTableProps<T>) => {
  const tableClasses = {
    filled: 'bg-gray-50 dark:bg-gray-800',
    outlined: 'border border-gray-300 dark:border-gray-600',
    ghost: 'bg-transparent',
  };

  const headerClasses = {
    filled:
      'bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600',
    outlined: 'border-b border-gray-300 dark:border-gray-600',
    ghost: 'border-b border-gray-200 dark:border-gray-600',
  };

  const rowClasses = {
    filled:
      'border-b border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700',
    outlined:
      'border-b border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800',
    ghost:
      'border-b border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700',
  };

  const sizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
  };

  const paddingClasses = {
    small: 'px-2 py-1',
    medium: 'px-4 py-3',
    large: 'px-6 py-4',
  };

  const [sortConfig, setSortConfig] = useState<{
    key: string;
    order: 'asc' | 'desc';
  } | null>(null);
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const displayedData = pageSize ? data.slice(0, pageSize) : data;

  const sortedData = useMemo(() => {
    if (!sortConfig) return displayedData;
    return [...displayedData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof T];
      const bValue = b[sortConfig.key as keyof T];
      if (aValue < bValue) return sortConfig.order === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.order === 'asc' ? 1 : -1;
      return 0;
    });
  }, [displayedData, sortConfig]);

  const handleSort = (key: string) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return prev.order === 'asc' ? { key, order: 'desc' } : null;
      }
      return { key, order: 'asc' };
    });
  };

  useEffect(() => {
    if (onRowSelect) {
      onRowSelect(selectedRows);
    }
  }, [selectedRows, onRowSelect]);

  const handleRowSelect = (row: T, checked: boolean) => {
    if (multiple) {
      setSelectedRows((prev) =>
        checked ? [...prev, row] : prev.filter((r) => r !== row),
      );
    } else {
      setSelectedRows(checked ? [row] : []);
    }
  };

  const finalData = sortConfig ? sortedData : displayedData;

  return (
    <div className={cn('overflow-x-auto', disabled && 'opacity-50', className)}>
      <table
        className={cn('w-full', sizeClasses[size], tableClasses[variant])}
        role="table"
      >
        <thead
          className={cn('text-left', headerClasses[variant])}
          role="rowgroup"
        >
          <tr role="row">
            {selectable && (
              <th
                className={cn(
                  paddingClasses[size],
                  'font-medium text-gray-900 dark:text-gray-100',
                )}
                role="columnheader"
              >
                {multiple && (
                  <input
                    type="checkbox"
                    checked={
                      selectedRows.length === finalData.length &&
                      finalData.length > 0
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedRows(finalData);
                      } else {
                        setSelectedRows([]);
                      }
                    }}
                  />
                )}
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.key}
                className={cn(
                  paddingClasses[size],
                  'font-medium text-gray-900 dark:text-gray-100',
                  column.sortable &&
                    'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600',
                )}
                style={column.width ? { width: column.width } : undefined}
                role="columnheader"
                onClick={
                  column.sortable ? () => handleSort(column.key) : undefined
                }
              >
                <div className="flex items-center justify-between">
                  <span>{column.title}</span>
                  {column.sortable && sortConfig?.key === column.key && (
                    <span className="ml-1">
                      {sortConfig.order === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {loading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <tr key={index} className={cn(rowClasses[variant])} role="row">
                {selectable && (
                  <td
                    className={cn(
                      paddingClasses[size],
                      'text-gray-700 dark:text-gray-300',
                    )}
                    role="cell"
                  >
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 animate-pulse rounded"></div>
                  </td>
                )}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      paddingClasses[size],
                      'text-gray-700 dark:text-gray-300',
                    )}
                    role="cell"
                  >
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 animate-pulse rounded"></div>
                  </td>
                ))}
              </tr>
            ))
          ) : finalData.length === 0 ? (
            <tr role="row">
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="text-center py-8 text-gray-500 dark:text-gray-400"
                role="cell"
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            finalData.map((row, index) => (
              <tr key={index} className={cn(rowClasses[variant])} role="row">
                {selectable && (
                  <td
                    className={cn(
                      paddingClasses[size],
                      'text-gray-700 dark:text-gray-300',
                    )}
                    role="cell"
                  >
                    <input
                      type={multiple ? 'checkbox' : 'radio'}
                      name={multiple ? undefined : 'row-select'}
                      checked={selectedRows.includes(row)}
                      onChange={(e) => handleRowSelect(row, e.target.checked)}
                    />
                  </td>
                )}
                {columns.map((column) => {
                  const dataKey = column.dataIndex || column.key;
                  const value = row[dataKey as keyof T];
                  return (
                    <td
                      key={column.key}
                      className={cn(
                        paddingClasses[size],
                        'text-gray-700 dark:text-gray-300',
                      )}
                      role="cell"
                    >
                      {column.render
                        ? column.render(value, row)
                        : String(value)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

DataTable.displayName = 'DataTable';

export default DataTable;
