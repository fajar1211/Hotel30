import { Link } from "@tanstack/react-router";
import { Sun, Phone, Mail, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative mt-24">
      {/* animated wave divider */}
      <div className="overflow-hidden leading-none -mb-px">
        <svg
          className="w-[200%] h-20 animate-wave text-ocean"
          viewBox="0 0 2880 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 C1680,80 1920,0 2160,40 C2400,80 2640,0 2880,40 L2880,80 L0,80 Z"
          />
        </svg>
      </div>
      <div className="bg-ocean text-ocean-foreground">
        <div className="mx-auto max-w-6xl px-5 py-14 grid gap-10 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-sun text-sunshine-foreground">
                <Sun className="h-5 w-5 animate-spin-slow" />
              </span>
              <span className="font-display font-bold text-xl">Santai Resort</span>
            </Link>
            <p className="mt-3 text-sm/relaxed text-ocean-foreground/80">
              Resort keluarga ramah anak di Singkawang. Suasana santai, kolam renang,
              waterboom & paket liburan seru.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold mb-3">Jelajahi</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:underline">Beranda</Link></li>
              <li><Link to="/kamar" className="hover:underline">Kamar Keluarga</Link></li>
              <li><Link to="/paket" className="hover:underline">Paket Keluarga</Link></li>
              <li><Link to="/aktivitas" className="hover:underline">Aktivitas</Link></li>
              <li><Link to="/testimoni" className="hover:underline">Testimoni</Link></li>
              <li><Link to="/kontak" className="hover:underline">Kontak</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold mb-3">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> Jl. Pantai Pasir Panjang, Singkawang</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +62 812 3456 7890</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> halo@santairesort.id</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold mb-3">Newsletter</h4>
            <p className="text-sm text-ocean-foreground/80 mb-3">Tips liburan keluarga, tiap bulan.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Email kamu"
                className="flex-1 rounded-full px-4 py-2 text-foreground bg-background/95 outline-none ring-0 focus:ring-2 focus:ring-sunshine"
              />
              <button className="rounded-full bg-gradient-sun text-sunshine-foreground font-bold px-4 py-2 shadow-pop hover-lift">
                Ikut
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-ocean-foreground/15">
          <div className="mx-auto max-w-6xl px-5 py-5 text-xs text-ocean-foreground/75 flex flex-wrap gap-2 justify-between">
            <span>© {new Date().getFullYear()} Santai Resort. Semua hak dilindungi.</span>
            <span>Dibuat dengan ❤︎ untuk keluarga Indonesia.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
