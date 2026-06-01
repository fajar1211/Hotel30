import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bed, Users, Baby, Wifi, Coffee } from "lucide-react";
import { PageHeader } from "@/components/Breadcrumb";
import deluxe from "@/assets/room-deluxe.jpg";
import family from "@/assets/room-family.jpg";
import villa from "@/assets/room-villa.jpg";

export const Route = createFileRoute("/kamar")({
  head: () => ({
    meta: [
      { title: "Kamar Keluarga — Santai Resort" },
      { name: "description", content: "Kamar luas, nyaman, dan ramah anak. Pilihan deluxe, family suite, dan villa privat dengan kolam." },
      { property: "og:title", content: "Kamar Keluarga — Santai Resort" },
      { property: "og:description", content: "Deluxe, Family Suite, dan Pool Villa untuk keluarga." },
      { property: "og:url", content: "/kamar" },
    ],
    links: [{ rel: "canonical", href: "/kamar" }],
  }),
  component: Kamar,
});

type RoomType = "all" | "deluxe" | "suite" | "villa";

const rooms = [
  { id: 1, img: deluxe, name: "Deluxe Family", type: "deluxe" as const, price: 850000, capacity: "2 dewasa + 2 anak", size: "32 m²" },
  { id: 2, img: family, name: "Family Suite", type: "suite" as const, price: 1250000, capacity: "2 dewasa + 3 anak", size: "48 m²" },
  { id: 3, img: villa, name: "Pool Villa", type: "villa" as const, price: 2450000, capacity: "4 dewasa + 2 anak", size: "85 m²" },
  { id: 4, img: deluxe, name: "Deluxe Garden", type: "deluxe" as const, price: 920000, capacity: "2 dewasa + 2 anak", size: "34 m²" },
  { id: 5, img: family, name: "Suite Ocean View", type: "suite" as const, price: 1480000, capacity: "2 dewasa + 3 anak", size: "52 m²" },
  { id: 6, img: villa, name: "Villa Premium", type: "villa" as const, price: 3200000, capacity: "6 dewasa + 4 anak", size: "120 m²" },
];

function Kamar() {
  const [filter, setFilter] = useState<RoomType>("all");
  const list = rooms.filter((r) => filter === "all" || r.type === filter);
  const filters: { key: RoomType; label: string }[] = [
    { key: "all", label: "Semua" },
    { key: "deluxe", label: "Deluxe" },
    { key: "suite", label: "Family Suite" },
    { key: "villa", label: "Villa" },
  ];

  return (
    <>
      <PageHeader
        title="Kamar Keluarga"
        subtitle="Tempat tidur empuk, kamar mandi luas, dan ruang main untuk si kecil."
        crumbs={[{ label: "Kamar" }]}
      />

      <section className="mx-auto max-w-6xl px-5 pb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              filter === f.key
                ? "bg-ocean text-ocean-foreground shadow-soft"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/70"
            }`}
          >
            {f.label}
          </button>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((r) => (
          <article key={r.id} className="group rounded-3xl bg-card shadow-soft hover-lift overflow-hidden flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={r.img} alt={r.name} loading="lazy" width={1200} height={800} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute top-3 left-3 rounded-full bg-sunshine px-3 py-1 text-xs font-bold text-sunshine-foreground shadow">
                {r.size}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-xl">{r.name}</h3>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{r.type}</p>
                </div>
                <Bed className="h-7 w-7 text-coral animate-bed-beat" />
              </div>

              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Users className="h-4 w-4 text-ocean" /> {r.capacity}</li>
                <li className="flex items-center gap-2"><Baby className="h-4 w-4 text-leaf" /> Baby cot tersedia</li>
                <li className="flex items-center gap-2"><Wifi className="h-4 w-4 text-ocean" /> WiFi cepat gratis</li>
                <li className="flex items-center gap-2"><Coffee className="h-4 w-4 text-coral" /> Sarapan termasuk</li>
              </ul>

              <div className="mt-5 pt-4 border-t flex items-end justify-between">
                <div>
                  <div className="text-2xl font-display font-bold text-ocean">
                    Rp {r.price.toLocaleString("id-ID")}
                  </div>
                  <div className="text-xs text-muted-foreground">/ malam</div>
                </div>
                <Link
                  to="/kontak"
                  className="rounded-full bg-gradient-sun px-5 py-2 text-sm font-bold text-sunshine-foreground shadow-pop hover:animate-bounce-ball"
                >
                  Lihat
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
