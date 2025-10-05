import React, { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn'; // Assume a utility for classnames, or use clsx

export type InputFieldVariant = 'filled' | 'outlined' | 'ghost';
export type InputFieldSize = 'sm' | 'md' | 'lg';
export type InputFieldType = 'text' | 'password' | 'email' | 'number';

export interface InputFieldProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: InputFieldVariant;
  size?: InputFieldSize;
  clearable?: boolean;
  type?: InputFieldType;
  loading?: boolean;
  id?: string;
  className?: string;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value,
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled = false,
      invalid = false,
      variant = 'outlined',
      size = 'md',
      clearable = false,
      type = 'text',
      loading = false,
      id,
      className,
      ...props
    },
    ref,
  ) => {
    const baseClasses =
      'w-full transition-colors duration-200 ease-in-out focus:outline-none';

    const variantClasses = {
      filled:
        'bg-transparent dark:bg-white/10 dark:backdrop-blur-md border-b-2 border-transparent focus:border-indigo-500 focus:ring-2 focus:ring-pink-400',
      outlined:
        'border border-gray-300 dark:border-gray-600 bg-transparent dark:bg-white/10 dark:backdrop-blur-md focus:border-indigo-500 focus:ring-2 focus:ring-pink-400',
      ghost:
        'bg-transparent border-b border-gray-300 dark:border-gray-600 dark:bg-white/10 dark:backdrop-blur-md focus:border-indigo-500 focus:ring-2 focus:ring-pink-400',
    };

    const sizeClasses = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-3 text-base',
      lg: 'px-5 py-4 text-lg',
    };

    const stateClasses = disabled
      ? 'opacity-50 cursor-not-allowed'
      : invalid
        ? 'ring-red-500 focus:ring-red-500'
        : '';

    const inputClasses = cn(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      stateClasses,
      className,
    );

    const [showPassword, setShowPassword] = useState(false);

    const helperId = helperText ? `${id}-helper` : undefined;
    const errorId = errorMessage ? `${id}-error` : undefined;
    const describedBy =
      [helperId, errorId].filter(Boolean).join(' ') || undefined;

    const handleClear = () => {
      onChange('');
    };

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    const inputType = type === 'password' && showPassword ? 'text' : type;

    return (
      <motion.div
        className="flex flex-col space-y-1"
        animate={invalid ? { x: [0, -10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        <motion.div
          className="relative"
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.1)" }}
        >
          <motion.input
            ref={ref}
            id={id}
            type={inputType}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className={inputClasses}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            whileFocus={{
              scale: 1.02,
              boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.5), 0 0 0 6px rgba(236, 72, 153, 0.3)"
            }}
            transition={{ duration: 0.2 }}
            {...props}
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
            {type === 'password' && !disabled && (
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            )}
            {clearable && value && !disabled && (
              <button
                type="button"
                onClick={handleClear}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                ✕
              </button>
            )}
            {loading && (
              <motion.div
                className="rounded-full h-4 w-4 border-2 border-transparent border-t-indigo-500 border-r-pink-400"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            )}
          </div>
        </motion.div>
        {helperText && !errorMessage && (
          <p id={helperId} className="text-sm text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )}
        {errorMessage && (
          <p id={errorId} className="text-sm text-red-500">
            {errorMessage}
          </p>
        )}
      </motion.div>
    );
  },
);

InputField.displayName = 'InputField';

export default InputField;
