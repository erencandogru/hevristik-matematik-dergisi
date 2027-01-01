import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'outline-dark';

const base =
  'inline-flex items-center justify-center gap-2 rounded-control px-5 py-2.5 text-[0.95rem] font-semibold no-underline transition-[transform,background-color,color,box-shadow] duration-200 ease-out motion-safe:hover:scale-[1.03] motion-safe:active:scale-[0.98]';

const variants: Record<Variant, string> = {
  // Altın yalnızca önemli eylemlerde
  primary: 'bg-gold-400 text-navy-900 hover:bg-gold-300',
  secondary: 'bg-navy-900 text-cream hover:bg-navy-700',
  outline: 'border border-navy-900 text-navy-900 hover:bg-mist-100',
  'outline-dark': 'border border-cream/60 text-cream hover:bg-white/10',
};

export function ButtonLink({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; children: ReactNode }) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Link>
  );
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ComponentProps<'button'> & { variant?: Variant }) {
  return (
    <button className={`${base} ${variants[variant]} disabled:cursor-not-allowed disabled:opacity-50 ${className}`} {...props}>
      {children}
    </button>
  );
}
