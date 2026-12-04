import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="container-site py-24 text-center">
      <div className="mx-auto max-w-xl rounded-3xl border border-brand-dark-border bg-brand-carbon p-10 text-white shadow-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-citrine">Error 404</p>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Page Not Found</h1>
        <p className="mt-4 text-sm text-brand-slate sm:text-base">
          The page you requested may have moved or does not exist on the KELVYNT Technologies
          corporate website.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="primary">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/services" variant="outline-dark">
            Tech Solutions
          </ButtonLink>
          <ButtonLink href="/contact" variant="teal">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
