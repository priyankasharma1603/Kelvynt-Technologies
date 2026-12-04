'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'charcoal' | 'teal' | 'outline' | 'outline-dark' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  // SRS §2.2 & Brand Guidelines p.4: Use Carbon text (#060807 / #1A1A1A) on Citrine (#D4DF55)!
  primary:
    'btn-citrine-sheen bg-brand-citrine text-brand-carbon hover:bg-brand-citrine-hover shadow-glow-citrine border border-transparent font-bold',
  charcoal:
    'bg-brand-charcoal text-white hover:bg-black shadow-sm border border-brand-dark-border font-semibold',
  teal:
    'bg-brand-teal text-brand-carbon hover:bg-brand-teal-deep hover:text-white shadow-sm border border-transparent font-bold',
  outline:
    'bg-white text-brand-charcoal border border-brand-border hover:border-brand-charcoal hover:bg-brand-cloud font-semibold',
  'outline-dark':
    'bg-white/5 text-white border border-white/20 hover:border-brand-teal hover:bg-white/10 font-semibold',
  ghost:
    'bg-transparent text-brand-charcoal hover:bg-brand-cloud border border-transparent font-semibold',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs sm:text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-sm sm:text-base',
};

const baseStyles =
  'group inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        'hover:scale-[1.015] active:scale-[0.985]',
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
