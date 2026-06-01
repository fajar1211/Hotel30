import { createFileRoute, Link } from "@tanstack/react-router";
import { Sun, Waves, Sparkles, Heart } from "lucide-react";
import heroPool from "@/assets/hero-pool.jpg";
import fam1 from "@/assets/family-1.jpg";
import fam2 from "@/assets/family-2.jpg";
import fam3 from "@/assets/family-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Santai Resort — Resort Keluarga Ramah Anak di Singkawang" },
      { name: "description", content: "Resort keluarga dengan kolam renang, taman bermain, waterboom, dan paket liburan seru. Suasana santai dan ramah untuk keluarga." },
      { property: "og:title", content: "Santai Resort — Resort Keluarga Ramah Anak di Singkawang" },
      { property: "og:description", content: "Suasana santai, kolam renang, waterboom, dan paket keluarga seru di Singkawang." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Beranda,
});

function Beranda() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroPool}
            alt="Anak-anak bermain di kolam renang resort"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ocean/70 via-ocean/30 to-sunshine/40" />
        </div>

        {/* spinning sun */}
        <div className="absolute top-24 right-6 md:right-16 z-10">
          <span className="relative inline-flex h-20 w-20 md:h-28 md:w-28 items-center justify-center rounded-full bg-sunshine text-sunshine-foreground shadow-pop">
            <Sun className="h-12 w-12 md:h-16 md:w-16 animate-spin-slow" />
          </span>
        </div>

        {/* floating buoy */}
        <div className="absolute bottom-16 left-6 md:left-20 z-10 animate-float">
          <div className="relative h-20 w-20 md:h-28 md:w-28 rounded-full bg-coral shadow-pop ring-8 ring-background/90 flex items-center justify-center">
            <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-background/95" />
          </div>
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pt-24 pb-40 md:pt-32 md:pb-56 text-ocean-foreground">
          <span className="inline-flex items-center gap-2 rounded-full bg-background/20 backdrop-blur px-4 py-1.5 text-xs font-bold uppercase tracking-wider ring-1 ring-background/30 animate-fade-up">
            <Sparkles className="h-3.5 w-3.5" /> Resort Keluarga Singkawang
          </span>
          <h1 className="mt-5 font-display font-bold text-5xl md:text-7xl leading-[1.05] text-balance drop-shadow-md animate-fade-up">
            Liburan keluarga,<br />
            <span className="text-sunshine">santai & seru.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg/relaxed text-background/90 text-balance animate-fade-up">
            Kolam renang, waterboom, taman bermain, dan kamar luas untuk seluruh keluarga.
            Tidur nyenyak, bangun bahagia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up">
            <Link to="/paket" className="inline-flex items-center rounded-full bg-gradient-sun px-7 py-3 font-bold text-sunshine-foreground shadow-pop hover-lift">
              Paket Keluarga
            </Link>
            <Link to="/kamar" className="inline-flex items-center rounded-full bg-background/15 backdrop-blur px-7 py-3 font-bold text-background ring-1 ring-background/40 hover:bg-background/25 transition">
              Lihat Kamar
            </Link>
          </div>
        </div>
      </section>

      {/* highlights */}
      <section className="mx-auto max-w-6xl px-5 -mt-16 relative z-10">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: Waves, t: "Kolam & Waterboom", d: "Aman untuk anak, ada area dangkal." },
            { icon: Heart, t: "Ramah Keluarga", d: "Kid-friendly menu & playground." },
            { icon: Sparkles, t: "Suasana Santai", d: "Taman luas, udara segar khas pantai." },
          ].map((f) => (
            <div key={t(f.t)} className="rounded-3xl bg-card p-6 shadow-soft hover-lift">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ocean/10 text-ocean">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-3 font-display font-bold text-lg">{f.t}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Keluarga Bahagia */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-ocean">Keluarga Bahagia</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl mt-1">Momen tak terlupakan, bersama yang tersayang.</h2>
          </div>
          <Link to="/testimoni" className="hidden md:inline-flex items-center text-sm font-bold text-ocean hover:underline">
            Lihat semua testimoni →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { src: fam1, cap: "Keluarga Rahmawati — Pontianak" },
            { src: fam2, cap: "Si kecil ketagihan waterboom!" },
            { src: fam3, cap: "Sarapan tropis tiap pagi." },
          ].map((p) => (
            <figure key={p.cap} className="group relative overflow-hidden rounded-3xl shadow-soft hover-lift">
              <img src={p.src} alt={p.cap} loading="lazy" width={800} height={800} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean/85 to-transparent p-4 text-sm font-semibold text-ocean-foreground">
                {p.cap}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="rounded-3xl bg-gradient-ocean p-10 md:p-14 text-ocean-foreground shadow-pop relative overflow-hidden">
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-sunshine/40 blur-2xl" />
          <h3 className="font-display font-bold text-3xl md:text-4xl text-balance max-w-2xl">
            Siap untuk liburan keluarga yang santai & seru?
          </h3>
          <p className="mt-3 max-w-xl text-background/85">
            Pilih paket favoritmu — Hemat, Seru, atau VIP — dan biarkan kami yang urus sisanya.
          </p>
          <Link to="/paket" className="mt-6 inline-flex rounded-full bg-gradient-sun px-7 py-3 font-bold text-sunshine-foreground shadow-pop hover-lift">
            Lihat Paket Keluarga
          </Link>
        </div>
      </section>
    </>
  );
}

function t(s: string) { return s; }
