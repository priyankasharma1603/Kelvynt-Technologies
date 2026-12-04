import Image from 'next/image';
import { cn } from '@/lib/utils';

export function KelvyntLogo({
  variant = 'dark-surface',
  className,
  priority = false,
}: {
  variant?: 'dark-surface' | 'light-surface' | 'monogram';
  className?: string;
  priority?: boolean;
}) {
  if (variant === 'monogram') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={cn('h-9 w-9', className)}
        role="img"
        aria-label="KELVYNT K Monogram"
      >
        <defs>
          <linearGradient id="kMonoGrad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4DF55" />
            <stop offset="55%" stopColor="#2BBF9A" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="#060807" />
        <path d="M16 14L24 10V40L16 46V14Z" fill="url(#kMonoGrad)" />
        <path d="M17 48C23 32 34 22 49 18L41 28C32 31 24 38 17 48Z" fill="url(#kMonoGrad)" />
        <path d="M26 39C33 32 41 37 49 48H39C34 41 30 39 26 39Z" fill="#2BBF9A" />
      </svg>
    );
  }

  if (variant === 'light-surface') {
    return (
      <span className={cn('inline-flex items-center gap-2.5', className)}>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="h-9 w-9 shrink-0"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="kLightGrad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D4DF55" />
              <stop offset="60%" stopColor="#2BBF9A" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="11" fill="#060807" />
          <path d="M12 11L18 8V30L12 35V11Z" fill="url(#kLightGrad)" />
          <path d="M13 36C18 24 26 16 37 13L31 21C24 23 18 28 13 36Z" fill="url(#kLightGrad)" />
          <path d="M20 29C25 24 31 28 37 36H29C26 31 23 29 20 29Z" fill="#2BBF9A" />
        </svg>
        <span className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-[0.22em] text-brand-charcoal">
            KELVYNT
          </span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.26em] text-brand-slate">
            TECHNOLOGIES
          </span>
        </span>
      </span>
    );
  }

  return (
    <Image
      src="/images/KELVYNT Neon Ribbon Logo.png"
      alt="KELVYNT Technologies"
      width={168}
      height={56}
      priority={priority}
      className={cn('h-10 w-auto object-contain sm:h-11', className)}
    />
  );
}
