import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1 text-muted-foreground">
        <li>
          <Link to="/" className="inline-flex items-center gap-1 hover:text-ocean">
            <Home className="h-3.5 w-3.5" /> Beranda
          </Link>
        </li>
        {items.map((it, i) => (
          <li key={i} className="inline-flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5" />
            {it.to ? (
              <Link to={it.to} className="hover:text-ocean">{it.label}</Link>
            ) : (
              <span className="text-foreground font-semibold">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ title, subtitle, crumbs }: { title: string; subtitle?: string; crumbs: { label: string; to?: string }[] }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-sunshine/40 blur-3xl" aria-hidden />
      <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-ocean/30 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-8">
        <Crumbs items={crumbs} />
        <h1 className="mt-4 font-display font-bold text-4xl md:text-5xl tracking-tight text-balance">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-muted-foreground text-balance">{subtitle}</p>}
      </div>
    </section>
  );
}
