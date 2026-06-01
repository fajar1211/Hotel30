import { Link } from "@tanstack/react-router";
import { Sun, Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { to: "/", label: "Beranda" },
  { to: "/kamar", label: "Kamar" },
  { to: "/paket", label: "Paket" },
  { to: "/aktivitas", label: "Aktivitas" },
  { to: "/testimoni", label: "Testimoni" },
  { to: "/kontak", label: "Kontak" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/75 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-sun text-sunshine-foreground shadow-pop">
            <Sun className="h-5 w-5 animate-spin-slow" />
          </span>
          <span className="font-display font-bold text-xl tracking-tight">
            Santai<span className="text-ocean">Resort</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="px-3 py-2 rounded-full text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground data-[status=active]:bg-ocean data-[status=active]:text-ocean-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/kontak"
          className="hidden md:inline-flex items-center rounded-full bg-gradient-sun px-5 py-2 text-sm font-bold text-sunshine-foreground shadow-pop hover-lift"
        >
          Pesan Sekarang
        </Link>

        <button
          aria-label="Menu"
          className="md:hidden rounded-full p-2 hover:bg-secondary"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/60 bg-background/95">
          <nav className="flex flex-col p-3 gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-secondary data-[status=active]:bg-ocean data-[status=active]:text-ocean-foreground"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
