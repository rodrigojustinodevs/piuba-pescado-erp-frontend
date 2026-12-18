'use client';

import { forwardRef } from 'react';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  requiredIndicator?: boolean;
  error?: string;
  /** Texto de apoio abaixo do campo (some quando há erro). */
  helperText?: string;
  /** `warning`: aviso que não impede o envio (ex.: valor fora do recomendado). */
  helperTone?: 'default' | 'warning';
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    requiredIndicator,
    error,
    helperText,
    helperTone = 'default',
    className = '',
    id,
    disabled,
    ...props
  },
  ref,
) {
  const inputId = id ?? props.name;
  const messageId = inputId ? `${inputId}-message` : undefined;
  const message = error ?? helperText;
  const describedBy =
    [props['aria-describedby'], message ? messageId : undefined].filter(Boolean).join(' ') ||
    undefined;

  return (
    <div>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[#0F172A] mb-1 block">
          {label} {requiredIndicator && <span className="text-red-600">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        disabled={disabled}
        className={[
          'w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0F172A]',
          'focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] focus:border-[#0EA5A4] transition',
          disabled ? 'opacity-60 cursor-not-allowed' : '',
          error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : '',
          !error && helperText && helperTone === 'warning' ? 'border-amber-400' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={describedBy}
      />
      {error ? (
        <p id={messageId} role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : null}
      {!error && helperText ? (
        <p
          id={messageId}
          aria-live="polite"
          className={`mt-1 text-xs ${helperTone === 'warning' ? 'text-amber-700' : 'text-slate-500'}`}
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
});
