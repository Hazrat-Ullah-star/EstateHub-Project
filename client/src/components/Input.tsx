import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = '',
  id,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label ? (
        <label htmlFor={id} className="text-sm font-semibold text-slate-700">
          {label}
        </label>
      ) : null}
      <input
        id={id}
        className={`form-input px-3.5 py-2.5 text-sm w-full text-slate-800 border-slate-300 ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : ''
        } ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-red-500">{error}</span> : null}
    </div>
  );
};
