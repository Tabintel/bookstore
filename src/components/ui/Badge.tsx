import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'new' | 'bestseller' | 'sale';
  children: ReactNode;
}

export default function Badge({ variant = 'new', children }: BadgeProps) {
  const variants = {
    new: 'bg-(--color-info) text-white',
    bestseller: 'bg-(--color-accent) text-white',
    sale: 'bg-(--color-error) text-white',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]}`}>
      {children}
    </span>
  );
}