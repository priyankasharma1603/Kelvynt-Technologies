export default function Loading() {
  return (
    <div className="container-site py-20" aria-busy="true" aria-label="Loading page content">
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-48 rounded-lg bg-slate-200" />
        <div className="h-12 w-3/4 rounded-xl bg-slate-200" />
        <div className="grid gap-6 pt-4 md:grid-cols-3">
          <div className="h-44 rounded-xl bg-white border border-brand-border" />
          <div className="h-44 rounded-xl bg-white border border-brand-border" />
          <div className="h-44 rounded-xl bg-white border border-brand-border" />
        </div>
      </div>
    </div>
  );
}
