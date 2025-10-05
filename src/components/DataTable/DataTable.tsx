import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export type DataTableVariant = 'filled' | 'outlined' | 'ghost';
export type DataTableSize = 'small' | 'medium' | 'large';

const tableVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const headerRowVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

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
    filled: 'bg-gray-50 dark:bg-gray-800 dark:bg-white/5 dark:backdrop-blur-md',
    outlined: 'border border-gray-300 dark:border-gray-600 dark:bg-white/5 dark:backdrop-blur-md',
    ghost: 'bg-transparent dark:bg-white/5 dark:backdrop-blur-md',
  };

  const headerClasses = {
    filled:
      'bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600',
    outlined: 'border-b border-gray-300 dark:border-gray-600',
    ghost: 'border-b border-gray-200 dark:border-gray-600',
  };

  const rowClasses = {
    filled:
      'border-b border-gray-200 dark:border-gray-600 transition-all duration-200',
    outlined:
      'border-b border-gray-200 dark:border-gray-600 transition-all duration-200',
    ghost:
      'border-b border-gray-200 dark:border-gray-600 transition-all duration-200',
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn('overflow-x-auto', disabled && 'opacity-50', className)}
    >
      <table
        className={cn('w-full', sizeClasses[size], tableClasses[variant])}
        role="table"
      >
        <motion.thead
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={cn('text-left', headerClasses[variant])}
          role="rowgroup"
        >
          <motion.tr variants={headerRowVariants} initial="hidden" animate="visible" role="row">
            {selectable && (
              <motion.th
                variants={rowVariants}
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
              </motion.th>
            )}
            {columns.map((column) => (
              <motion.th
                variants={rowVariants}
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
                    <motion.span
                      animate={{ rotate: sortConfig.order === 'desc' ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="ml-1"
                    >
                      {sortConfig.order === 'asc' ? '↑' : '↓'}
                    </motion.span>
                  )}
                </div>
              </motion.th>
            ))}
          </motion.tr>
        </motion.thead>
        <motion.tbody
          variants={tableVariants}
          initial="hidden"
          animate="visible"
          role="rowgroup"
        >
          {loading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <motion.tr key={index} variants={rowVariants} className={cn(rowClasses[variant])} role="row">
                {selectable && (
                  <td
                    className={cn(
                      paddingClasses[size],
                      'text-gray-700 dark:text-gray-300',
                    )}
                    role="cell"
                  >
                    <motion.div
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="h-4 bg-gray-300 dark:bg-gray-600 rounded"
                    ></motion.div>
                  </td>
                )}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      paddingClasses[size],
                      'text-gray-700 dark:text-gray-300 text-center',
                    )}
                    role="cell"
                  >
                    <motion.div
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="h-4 bg-gray-300 dark:bg-gray-600 rounded"
                    ></motion.div>
                  </td>
                ))}
              </motion.tr>
            ))
          ) : finalData.length === 0 ? (
            <motion.tr variants={rowVariants} role="row">
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="text-center py-8 text-gray-500 dark:text-gray-400"
                role="cell"
              >
                {emptyText}
              </td>
            </motion.tr>
          ) : (
            finalData.map((row, index) => (
              <motion.tr
                key={index}
                variants={rowVariants}
                className={cn(
                  rowClasses[variant],
                  selectedRows.includes(row) && 'bg-gradient-to-r from-blue-500/10 to-purple-500/10'
                )}
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)" }}
                role="row"
              >
                {selectable && (
                  <td
                    className={cn(
                      paddingClasses[size],
                      'text-gray-700 dark:text-gray-300 text-center',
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
                        'text-gray-700 dark:text-gray-300 text-center',
                      )}
                      role="cell"
                    >
                      {column.render
                        ? column.render(value, row)
                        : String(value)}
                    </td>
                  );
                })}
              </motion.tr>
            ))
          )}
        </motion.tbody>
      </table>
    </motion.div>
  );
};

DataTable.displayName = 'DataTable';

export default DataTable;
