import React from 'react';
import { cn } from '../../utils/cn';

export type DataTableVariant = 'filled' | 'outlined' | 'ghost';
export type DataTableSize = 'small' | 'medium' | 'large';

export interface Column<T = Record<string, unknown>> {
  key: keyof T;
  label: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

export interface DataTableProps<T = Record<string, unknown>> {
  data: T[];
  columns: Column<T>[];
  variant?: DataTableVariant;
  size?: DataTableSize;
  className?: string;
}

const DataTable = <T,>({
  data,
  columns,
  variant = 'outlined',
  size = 'medium',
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

  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className={cn('w-full', sizeClasses[size], tableClasses[variant])}>
        <thead className={cn('text-left', headerClasses[variant])}>
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={cn(
                  paddingClasses[size],
                  'font-medium text-gray-900 dark:text-gray-100',
                )}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className={cn(rowClasses[variant])}>
              {columns.map((column) => (
                <td
                  key={String(column.key)}
                  className={cn(
                    paddingClasses[size],
                    'text-gray-700 dark:text-gray-300',
                  )}
                >
                  {column.render
                    ? column.render(row[column.key], row)
                    : String(row[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

DataTable.displayName = 'DataTable';

export default DataTable;
