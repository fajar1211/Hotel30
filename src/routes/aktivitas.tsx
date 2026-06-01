import { createFileRoute } from "@tanstack/react-router";
import { Waves, Bike, ToyBrick, PawPrint, Droplets, Utensils, Music, Trees } from "lucide-react";
import { PageHeader } from "@/components/Breadcrumb";

export const Route = createFileRoute("/aktivitas")({
  head: () => ({
    meta: [
      { title: "Aktivitas Seru — Santai Resort" },
      { name: "description", content: "Renang, sepeda, taman bermain, mini zoo, waterboom, dan lebih banyak lagi untuk keluarga." },
      { property: "og:title", content: "Aktivitas Seru — Santai Resort" },
      { property: "og:description", content: "Aktivitas keluarga tanpa henti — di darat dan di air." },
      { property: "og:url", content: "/aktivitas" },
    ],
    links: [{ rel: "canonical", href: "/aktivitas" }],
  }),
  component: Aktivitas,
});

const activities = [
  { icon: Waves, name: "Kolam Renang", desc: "Kolam dewasa & area dangkal anak dengan lifeguard standby.", sport: true, tone: "ocean" },
  { icon: Bike, name: "Sepeda Keliling", desc: "Pinjam sepeda gratis untuk berkeliling resort dan pantai.", sport: true, tone: "leaf" },
  { icon: ToyBrick, name: "Taman Bermain", desc: "Perosotan, ayunan, dan area pasir aman untuk balita.", sport: false, tone: "sunshine" },
  { icon: PawPrint, name: "Mini Zoo", desc: "Beri makan kelinci, kambing mini, dan burung kakatua.", sport: false, tone: "coral" },
  { icon: Droplets, name: "Waterboom", desc: "Seluncuran panjang dan ember tumpah raksasa.", sport: true, tone: "ocean" },
  { icon: Utensils, name: "Kelas Memasak", desc: "Bikin kue tradisional bareng chef setiap akhir pekan.", sport: false, tone: "coral" },
  { icon: Music, name: "Live Acoustic", desc: "Musik santai setiap malam di taman tengah.", sport: false, tone: "sunshine" },
  { icon: Trees, name: "Jungle Trail", desc: "Trekking ringan untuk keluarga, durasi 45 menit.", sport: true, tone: "leaf" },
];

const toneMap: Record<string, string> = {
  ocean: "bg-ocean/10 text-ocean",
  leaf: "bg-leaf/15 text-leaf",
  sunshine: "bg-sunshine/30 text-sunshine-foreground",
  coral: "bg-coral/15 text-coral",
};

function Aktivitas() {
  return (
    <>
      <PageHeader
        title="Aktivitas Seru"
        subtitle="Pilihan kegiatan buat semua umur — dari balita sampai kakek nenek."
        crumbs={[{ label: "Aktivitas" }]}
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {activities.map((a) => (
          <article
            key={a.name}
            className="group relative rounded-3xl bg-card p-6 shadow-soft hover-lift overflow-hidden"
          >
            <div className={`relative inline-flex h-16 w-16 items-center justify-center rounded-2xl ${toneMap[a.tone]}`}>
              <a.icon className="h-8 w-8" />
              {a.sport && (
                <span
                  aria-hidden
                  className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-coral shadow ring-2 ring-background animate-bounce-ball"
                />
              )}
            </div>
            <h3 className="mt-4 font-display font-bold text-lg">{a.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
              {a.desc}
            </p>
          </article>
        ))}
      </section>
    </>
  );
}
