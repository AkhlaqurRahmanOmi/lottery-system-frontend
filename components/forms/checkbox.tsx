import React from 'react';

export interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  error?: string;
  helpText?: string;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
  error,
  helpText,
  className = '',
}) => {
  const checkboxId = `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={`space-y-1 ${className}`}>
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            id={checkboxId}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            disabled={disabled}
            className={`
              h-4 w-4 rounded border-gray-300 text-blue-600 
              focus:ring-blue-500 focus:ring-2 focus:ring-offset-0
              disabled:cursor-not-allowed disabled:opacity-50
              ${error ? 'border-red-300' : 'border-gray-300'}
            `}
            aria-describedby={
              error ? `${checkboxId}-error` : 
              helpText ? `${checkboxId}-help` : undefined
            }
          />
        </div>
        <div className="ml-3">
          <label
            htmlFor={checkboxId}
            className={`text-sm font-medium ${
              disabled ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 cursor-pointer'
            }`}
          >
            {label}
          </label>
          {helpText && !error && (
            <p id={`${checkboxId}-help`} className="text-sm text-gray-500 mt-1">
              {helpText}
            </p>
          )}
          {error && (
            <p id={`${checkboxId}-error`} className="text-sm text-red-600 mt-1" role="alert" aria-live="polite">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkbox;