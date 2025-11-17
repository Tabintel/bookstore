import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block label-base text-(--color-text) mb-1.5">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all body-base ${
          error
            ? 'border-(--color-error) focus:ring-(--color-error)'
            : 'border-(--color-border) focus:ring-(--color-accent) focus:border-transparent'
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 body-sm text-(--color-error)">{error}</p>
      )}
    </div>
  );
}