import React from 'react';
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

  const displayedData = pageSize ? data.slice(0, pageSize) : data;

  return (
    <div
      className={cn(
        'overflow-x-auto relative',
        disabled && 'opacity-50',
        className,
      )}
    >
      {loading && (
        <div className="absolute inset-0 bg-white dark:bg-gray-800 bg-opacity-75 flex items-center justify-center z-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      )}
      <table className={cn('w-full', sizeClasses[size], tableClasses[variant])}>
        <thead className={cn('text-left', headerClasses[variant])}>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={cn(
                  paddingClasses[size],
                  'font-medium text-gray-900 dark:text-gray-100',
                )}
                style={column.width ? { width: column.width } : undefined}
              >
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {displayedData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center py-8 text-gray-500 dark:text-gray-400"
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            displayedData.map((row, index) => (
              <tr key={index} className={cn(rowClasses[variant])}>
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
