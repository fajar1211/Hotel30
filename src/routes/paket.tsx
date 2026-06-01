import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Star } from "lucide-react";
import { PageHeader } from "@/components/Breadcrumb";

export const Route = createFileRoute("/paket")({
  head: () => ({
    meta: [
      { title: "Paket Keluarga — Santai Resort" },
      { name: "description", content: "Pilih paket Hemat, Seru, atau VIP. Sudah termasuk kamar, sarapan, dan akses kolam & waterboom." },
      { property: "og:title", content: "Paket Keluarga — Santai Resort" },
      { property: "og:description", content: "Paket liburan keluarga lengkap & ekonomis." },
      { property: "og:url", content: "/paket" },
    ],
    links: [{ rel: "canonical", href: "/paket" }],
  }),
  component: Paket,
});

const packages = [
  {
    name: "Hemat",
    color: "leaf",
    price: 1_650_000,
    nights: "2 hari 1 malam",
    badge: null as string | null,
    features: ["Kamar Deluxe Family", "Sarapan untuk 4 orang", "Akses kolam renang", "Welcome drink", "WiFi gratis"],
  },
  {
    name: "Seru",
    color: "sunshine",
    price: 2_850_000,
    nights: "3 hari 2 malam",
    badge: "Paling Populer",
    features: ["Family Suite", "Sarapan & makan malam", "Akses waterboom & kolam", "Tiket mini zoo", "Aktivitas anak harian", "Late check-out"],
  },
  {
    name: "VIP",
    color: "coral",
    price: 5_900_000,
    nights: "4 hari 3 malam",
    badge: "Premium",
    features: ["Pool Villa privat", "Full board meals", "Akses waterboom + spa", "Tur kota Singkawang", "Penjemputan bandara", "Personal butler", "Hadiah souvenir"],
  },
];

function Paket() {
  return (
    <>
      <PageHeader
        title="Paket Keluarga"
        subtitle="Tiga pilihan paket — semua sudah termasuk kebahagiaan."
        crumbs={[{ label: "Paket" }]}
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 grid md:grid-cols-3 gap-6 md:gap-5">
        {packages.map((p, i) => {
          const featured = i === 1;
          return (
            <article
              key={p.name}
              className={`group relative rounded-3xl p-7 shadow-soft hover-lift overflow-hidden flex flex-col ${
                featured ? "bg-gradient-ocean text-ocean-foreground md:scale-105 z-10 shadow-pop" : "bg-card"
              }`}
            >
              {p.badge && (
                <span className={`absolute top-4 right-4 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  featured ? "bg-sunshine text-sunshine-foreground" : "bg-coral text-coral-foreground"
                }`}>
                  <Star className="h-3 w-3" /> {p.badge}
                </span>
              )}

              {/* waving character */}
              <div className="absolute -bottom-6 -right-4 text-7xl opacity-90 origin-bottom-right select-none group-hover:animate-wave-hand">
                {i === 0 ? "👨‍👩‍👧" : i === 1 ? "👨‍👩‍👧‍👦" : "🤵"}
              </div>

              <h3 className="font-display font-bold text-3xl">{p.name}</h3>
              <p className={`text-sm mt-1 ${featured ? "text-background/80" : "text-muted-foreground"}`}>{p.nights}</p>

              <div className="mt-5">
                <div className="font-display font-bold text-4xl">
                  Rp {p.price.toLocaleString("id-ID")}
                </div>
                <div className={`text-xs ${featured ? "text-background/75" : "text-muted-foreground"}`}>/ paket keluarga</div>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      featured ? "bg-sunshine text-sunshine-foreground" : "bg-leaf/20 text-leaf"
                    }`}>
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/kontak"
                className={`mt-7 inline-flex justify-center items-center rounded-full px-6 py-3 font-bold shadow-pop hover-lift ${
                  featured
                    ? "bg-gradient-sun text-sunshine-foreground"
                    : "bg-ocean text-ocean-foreground"
                }`}
              >
                Pesan Paket
              </Link>
            </article>
          );
        })}
      </section>
    </>
  );
}
