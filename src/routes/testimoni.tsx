import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import { PageHeader } from "@/components/Breadcrumb";
import fam1 from "@/assets/family-1.jpg";
import fam2 from "@/assets/family-2.jpg";
import fam3 from "@/assets/family-3.jpg";

export const Route = createFileRoute("/testimoni")({
  head: () => ({
    meta: [
      { title: "Testimoni Keluarga — Santai Resort" },
      { name: "description", content: "Cerita keluarga yang sudah berlibur di Santai Resort. Baca review jujur & tulis ulasanmu." },
      { property: "og:title", content: "Testimoni Keluarga — Santai Resort" },
      { property: "og:description", content: "Review jujur dari keluarga yang sudah menginap." },
      { property: "og:url", content: "/testimoni" },
    ],
    links: [{ rel: "canonical", href: "/testimoni" }],
  }),
  component: Testimoni,
});

const reviews = [
  { name: "Keluarga Rahmawati", from: "Pontianak", img: fam1, stars: 5, text: "Anak-anak ketagihan waterboom. Stafnya ramah dan sabar sama balita. Sarapannya enak banget!" },
  { name: "Keluarga Wijaya", from: "Jakarta", img: fam3, stars: 5, text: "Suasananya santai, jauh dari kebisingan kota. Kamar luas dan bersih. Pasti balik lagi." },
  { name: "Keluarga Tanjung", from: "Singkawang", img: fam2, stars: 4, text: "Mini zoo dan playground jadi favorit anak-anak. Recommended untuk staycation singkat." },
  { name: "Keluarga Lim", from: "Medan", img: fam1, stars: 5, text: "Paket VIP-nya memanjakan. Villanya cantik, kolam pribadi bikin betah seharian." },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < count ? "fill-sunshine text-sunshine" : "text-muted-foreground/30"}`}
          style={i < count ? { animation: `star-fill .35s ease-out ${i * 0.12}s both` } : undefined}
        />
      ))}
    </div>
  );
}

function Testimoni() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((v) => (v + 1) % reviews.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <PageHeader
        title="Testimoni Keluarga"
        subtitle="Cerita nyata dari keluarga yang sudah berlibur bersama kami."
        crumbs={[{ label: "Testimoni" }]}
      />

      {/* slider */}
      <section className="mx-auto max-w-5xl px-5 pb-12">
        <div className="relative overflow-hidden rounded-3xl bg-card shadow-soft">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${idx * 100}%)` }}
          >
            {reviews.map((r, i) => (
              <div key={i} className="min-w-full p-8 md:p-12 grid md:grid-cols-[200px_1fr] gap-6 items-center">
                <img src={r.img} alt={r.name} loading="lazy" width={400} height={400} className="h-40 w-40 rounded-full object-cover ring-4 ring-sunshine/40 mx-auto md:mx-0" />
                <div>
                  <Quote className="h-8 w-8 text-ocean/40" />
                  <p className="mt-2 text-lg/relaxed text-balance">"{r.text}"</p>
                  <div className="mt-4 flex items-center gap-3">
                    {idx === i ? <Stars count={r.stars} /> : <Stars count={r.stars} />}
                    <div className="text-sm">
                      <div className="font-bold">{r.name}</div>
                      <div className="text-muted-foreground">{r.from}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-ocean" : "w-2 bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* grid */}
      <section className="mx-auto max-w-6xl px-5 pb-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {reviews.map((r, i) => (
          <article key={i} className="rounded-3xl bg-card p-5 shadow-soft hover-lift">
            <div className="flex items-center gap-3">
              <img src={r.img} alt={r.name} loading="lazy" width={120} height={120} className="h-12 w-12 rounded-full object-cover" />
              <div>
                <div className="font-bold text-sm">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.from}</div>
              </div>
            </div>
            <Stars count={r.stars} />
            <p className="mt-3 text-sm text-muted-foreground line-clamp-4">"{r.text}"</p>
          </article>
        ))}
      </section>

      {/* form */}
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <div className="rounded-3xl bg-card p-8 md:p-10 shadow-soft">
          <h2 className="font-display font-bold text-2xl">Tulis Ulasanmu</h2>
          <p className="text-sm text-muted-foreground mt-1">Cerita pengalamanmu — bantu keluarga lain memilih liburan terbaik.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); alert("Terima kasih atas ulasannya! 🌴"); }}
            className="mt-6 grid gap-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Nama keluarga" className="rounded-full bg-secondary px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean" />
              <input required placeholder="Kota asal" className="rounded-full bg-secondary px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">Rating:</span>
              <Stars count={5} />
            </div>
            <textarea required rows={4} placeholder="Cerita pengalamanmu..." className="rounded-2xl bg-secondary px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean" />
            <button className="justify-self-start rounded-full bg-gradient-sun px-7 py-3 font-bold text-sunshine-foreground shadow-pop hover-lift">
              Kirim Ulasan
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
