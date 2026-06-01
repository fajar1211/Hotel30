import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Calendar, Users } from "lucide-react";
import { PageHeader } from "@/components/Breadcrumb";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: [
      { title: "Kontak & Booking — Santai Resort" },
      { name: "description", content: "Pesan paket keluarga, hubungi WhatsApp, atau kunjungi kami di Singkawang." },
      { property: "og:title", content: "Kontak & Booking — Santai Resort" },
      { property: "og:description", content: "WhatsApp, telepon, dan form booking online." },
      { property: "og:url", content: "/kontak" },
    ],
    links: [{ rel: "canonical", href: "/kontak" }],
  }),
  component: Kontak,
});

function Kontak() {
  return (
    <>
      <PageHeader
        title="Kontak & Booking"
        subtitle="Tanya apapun atau langsung pesan paket keluarga sekarang."
        crumbs={[{ label: "Kontak" }]}
      />

      {/* CTA besar */}
      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="rounded-3xl bg-gradient-ocean text-ocean-foreground p-8 md:p-12 shadow-pop relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-sunshine/40 blur-2xl" />
          <div className="grid md:grid-cols-[1fr_auto] items-center gap-6">
            <div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-balance">
                Pesan Paket Keluarga sekarang —<br />
                tinggal pilih tanggal, kami siapkan kebahagiaan.
              </h2>
              <p className="mt-2 text-background/85">Respon &lt; 10 menit di jam kerja.</p>
            </div>
            <a
              href="https://wa.me/6281234567890"
              target="_blank" rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-sun px-8 py-4 font-bold text-sunshine-foreground shadow-pop animate-pulse-soft"
            >
              <MessageCircle className="h-5 w-5" /> Pesan Paket Keluarga
            </a>
          </div>
        </div>
      </section>

      {/* contact + form */}
      <section className="mx-auto max-w-6xl px-5 pb-12 grid lg:grid-cols-2 gap-6">
        {/* info */}
        <div className="space-y-4">
          {[
            { icon: Phone, t: "Telepon", d: "+62 812 3456 7890", h: "tel:+6281234567890" },
            { icon: MessageCircle, t: "WhatsApp", d: "+62 812 3456 7890", h: "https://wa.me/6281234567890" },
            { icon: Mail, t: "Email", d: "halo@santairesort.id", h: "mailto:halo@santairesort.id" },
            { icon: MapPin, t: "Alamat", d: "Jl. Pantai Pasir Panjang KM 5, Singkawang, Kalbar" },
          ].map((c) => (
            <a key={c.t} href={c.h} className="flex items-start gap-4 rounded-3xl bg-card p-5 shadow-soft hover-lift">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ocean/10 text-ocean shrink-0">
                <c.icon className="h-6 w-6" />
              </span>
              <div>
                <div className="font-bold">{c.t}</div>
                <div className="text-sm text-muted-foreground">{c.d}</div>
              </div>
            </a>
          ))}
        </div>

        {/* form */}
        <form
          onSubmit={(e) => { e.preventDefault(); alert("Booking diterima! Tim kami akan menghubungi Anda."); }}
          className="rounded-3xl bg-card p-7 md:p-8 shadow-soft grid gap-4"
        >
          <h3 className="font-display font-bold text-2xl">Form Booking</h3>
          <input required placeholder="Nama lengkap" className="rounded-full bg-secondary px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean" />
          <div className="grid sm:grid-cols-2 gap-4">
            <input required type="email" placeholder="Email" className="rounded-full bg-secondary px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean" />
            <input required placeholder="No. WhatsApp" className="rounded-full bg-secondary px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input required type="date" className="w-full rounded-full bg-secondary pl-10 pr-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean" />
            </label>
            <label className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <select className="w-full appearance-none rounded-full bg-secondary pl-10 pr-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean">
                <option>2 dewasa</option>
                <option>2 dewasa + 1 anak</option>
                <option>2 dewasa + 2 anak</option>
                <option>2 dewasa + 3 anak</option>
                <option>Lainnya</option>
              </select>
            </label>
          </div>
          <select className="rounded-full bg-secondary px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean">
            <option>Pilih paket</option>
            <option>Hemat — Rp 1.650.000</option>
            <option>Seru — Rp 2.850.000</option>
            <option>VIP — Rp 5.900.000</option>
          </select>
          <textarea rows={4} placeholder="Permintaan khusus (opsional)" className="rounded-2xl bg-secondary px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean" />
          <button className="justify-self-start rounded-full bg-gradient-sun px-7 py-3 font-bold text-sunshine-foreground shadow-pop hover-lift">
            Kirim Booking
          </button>
        </form>
      </section>

      {/* wave divider */}
      <div className="overflow-hidden leading-none">
        <svg className="w-[200%] h-16 animate-wave text-ocean/20" viewBox="0 0 2880 80" preserveAspectRatio="none" aria-hidden>
          <path fill="currentColor" d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 C1680,80 1920,0 2160,40 C2400,80 2640,0 2880,40 L2880,80 L0,80 Z" />
        </svg>
      </div>

      {/* map */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="rounded-3xl overflow-hidden shadow-soft">
          <iframe
            title="Lokasi Santai Resort"
            src="https://www.google.com/maps?q=Pantai+Pasir+Panjang+Singkawang&output=embed"
            className="w-full h-[420px] border-0"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
