import type { AnchorHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-10 rounded-[9px] px-4 text-sm',
  md: 'h-12 rounded-[11px] px-[22px] text-[15px]',
  lg: 'h-[50px] rounded-[11px] px-6 text-[15px]',
};

const variantClasses: Record<Variant, string> = {
  primary: cn(
    'bg-accent font-semibold text-[#0A0A0B]',
    'border border-[color-mix(in_srgb,var(--color-accent)_55%,#000)]',
    'shadow-[0_12px_30px_-12px_color-mix(in_srgb,var(--color-accent)_90%,transparent)]',
    'transition-[transform,box-shadow,background-color] duration-200',
    'hover:-translate-y-0.5 hover:bg-accent-hover',
    'hover:shadow-[0_18px_40px_-12px_color-mix(in_srgb,var(--color-accent)_95%,transparent)]',
  ),
  ghost: cn(
    'bg-white/3 font-medium text-ink',
    'border border-white/12',
    'transition-all duration-200',
    'hover:-translate-y-0.5 hover:border-white/22 hover:bg-white/7',
  ),
};

/**
 * Landing-page CTA, rendered as an anchor since every CTA in the design
 * navigates. `primary` is the filled accent button with a glow shadow;
 * `ghost` is the translucent outline button.
 */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...anchorProps
}: ButtonLinkProps) {
  return (
    <a
      {...anchorProps}
      className={cn(
        'inline-flex items-center gap-2 whitespace-nowrap no-underline',
        sizeClasses[size],
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
