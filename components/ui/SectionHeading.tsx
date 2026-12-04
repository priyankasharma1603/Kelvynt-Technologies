import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'max-w-3xl space-y-3',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'text-xs font-bold uppercase tracking-[0.16em]',
            dark ? 'text-brand-citrine' : 'text-brand-teal-deep'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl',
          dark ? 'text-white' : 'text-brand-charcoal'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-base leading-relaxed sm:text-lg',
            dark ? 'text-slate-300' : 'text-brand-slate'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
