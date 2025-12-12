import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: "event-1",
    title: "ETH Latam Summit 2024",
    date: "15-17 Desember 2024",
    location: "Online & Buenos Aires",
    description: "Sebagai sponsor yang bangga, kami mengundang Anda ke konferensi Ethereum utama di Amerika Latin. Harapkan keynote yang inovatif tentang penskalaan Lapisan 2, panel mendalam tentang MEV, dan jaringan eksklusif dengan para pelopor industri.",
    cta: "Pesan Tempat Anda",
  },
  {
    id: "event-2",
    title: "Kelas Master Keamanan Kontrak Pintar",
    date: "28 November 2024",
    location: "Webinar Langsung",
    description: "Lokakarya lanjutan gratis untuk pengembang. Pelajari cara mengidentifikasi kerentanan umum, menguasai pola pengkodean yang aman, dan memahami teknik verifikasi formal untuk melindungi dApps Anda.",
    cta: "Daftar Gratis",
  },
  {
    id: "event-3",
    title: "Meja Bundar Regulasi Kripto: Peru",
    date: "Selasa Pertama Setiap Bulan",
    location: "Pusat Teknologi Lima",
    description: "Bergabunglah dengan para ahli hukum, pengusaha, dan pembuat kebijakan untuk membahas lanskap peraturan yang berkembang di Peru. Forum penting untuk memastikan kepatuhan dan mendorong pertumbuhan yang berkelanjutan.",
    cta: "Ikut Diskusi",
  },
];

export default function Events() {
  return (
    <section id="events" className="bg-background relative py-24 md:py-32 overflow-hidden">
       <div
        className="absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, hsla(var(--primary), 0.25), transparent 50%), linear-gradient(to left, hsla(var(--accent), 0.25), transparent 50%)',
          filter: 'blur(120px)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">Komunitas & Acara</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 2px 15px hsla(var(--accent), 0.1)' }}>
            Terlibat dengan Ekosistem
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
            Masa depan keuangan bersifat kolaboratif. Bergabunglah dengan acara pilihan kami untuk belajar dari para ahli terkemuka, memperdebatkan topik-topik penting, dan terhubung dengan komunitas dinamis yang membangun Web3 di Amerika Latin.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-16 [perspective:1200px]">
          {events.map((event, i) => {
            return (
              <Card key={event.id} className="group flex flex-col transform-gpu transition-all duration-500 hover:-translate-y-2 border bg-card/50 backdrop-blur-lg shadow-xl hover:shadow-primary/20" style={{ transform: `rotateY(${(i-1)*-4}deg)`}}>
                 <div className="transform-gpu transition-transform duration-500 group-hover:scale-[1.02]">
                <CardHeader className="flex-grow">
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>{event.date} • {event.location}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm mb-4">{event.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                   <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-inner-lg group-hover:shadow-primary/30">
                     {event.cta}
                   </Button>
                </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}