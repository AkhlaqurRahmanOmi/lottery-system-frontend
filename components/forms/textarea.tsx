import React from 'react';

export interface TextareaProps {
  label?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
  rows?: number;
  maxLength?: number;
  helpText?: string;
}

const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  required = false,
  placeholder,
  value,
  onChange,
  className = '',
  disabled = false,
  rows = 4,
  maxLength,
  helpText,
}) => {
  const textareaId = label ? `textarea-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined;
  
  const textareaClasses = `
    block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
    resize-vertical
    ${error 
      ? 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500' 
      : 'border-gray-300 text-gray-900'
    }
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        className={textareaClasses}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        required={required}
        rows={rows}
        maxLength={maxLength}
        aria-describedby={
          error ? `${textareaId}-error` : 
          helpText ? `${textareaId}-help` : undefined
        }
      />
      {maxLength && (
        <div className="text-right">
          <span className={`text-xs ${value.length > maxLength * 0.9 ? 'text-red-500' : 'text-gray-500'}`}>
            {value.length}/{maxLength}
          </span>
        </div>
      )}
      {helpText && !error && (
        <p id={`${textareaId}-help`} className="text-sm text-gray-500">
          {helpText}
        </p>
      )}
      {error && (
        <p id={`${textareaId}-error`} className="text-sm text-red-600" role="alert" aria-live="polite">
          {error}
        </p>
      )}
    </div>
  );
};

export default Textarea;