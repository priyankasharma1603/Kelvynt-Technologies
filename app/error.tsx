'use client';

import { Button, ButtonLink } from '@/components/ui/Button';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-site py-24 text-center">
      <div className="mx-auto max-w-xl rounded-3xl border border-brand-border bg-white p-10 shadow-card">
        <p className="text-xs font-bold uppercase tracking-widest text-red-600">Temporary Issue</p>
        <h1 className="mt-3 text-2xl font-extrabold text-brand-charcoal sm:text-3xl">
          We could not load this view right now
        </h1>
        <p className="mt-3 text-sm text-brand-slate">
          Please try reloading this page. If the issue persists, please reach out via our contact
          page.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button onClick={reset} variant="primary">
            Try Again
          </Button>
          <ButtonLink href="/" variant="outline">
            Return Home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
