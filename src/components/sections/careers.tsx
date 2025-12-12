import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const openPositions = [
  {
    title: "Insinyur Protokol Utama (Keamanan)",
    location: "Jarak Jauh (LATAM)",
    description: "Rancang dan perkuat infrastruktur blockchain inti yang mengamankan jutaan aset pengguna. Dorong inovasi dalam keamanan dan skalabilitas tingkat protokol.",
  },
  {
    title: "Manajer Pemasaran Pertumbuhan (DeFi)",
    location: "Buenos Aires, Argentina",
    description: "Buat dan laksanakan strategi pemasaran berbasis data untuk mempercepat adopsi produk DeFi kami yang inovatif. Anda akan memiliki corong akuisisi pengguna dari atas ke bawah.",
  },
  {
    title: "Desainer Produk Senior (Seluler)",
    location: "Mexico City, Meksiko",
    description: "Ambil alih pengalaman pengguna seluler kami. Anda akan memimpin desain platform seluler yang intuitif, elegan, dan kuat yang menyenangkan pengguna di setiap ketukan dan gesekan.",
  }
];

export default function Careers() {
  return (
    <section id="careers" className="bg-background py-24 md:py-32 relative overflow-hidden">
       <div
        className="absolute inset-y-0 left-0 w-1/3 -z-10 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, hsla(var(--accent)), transparent)',
          filter: 'blur(140px)',
        }}
      />
        <div
        className="absolute inset-y-0 right-0 w-1/3 -z-10 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to left, hsla(var(--primary)), transparent)',
          filter: 'blur(140px)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-1">
          <div className="space-y-4 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">Bergabunglah dengan Tim Kami</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 2px 15px hsla(var(--accent), 0.1)' }}>
              Berinovasi di Garis Depan Keuangan
            </h2>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
              Kami adalah kumpulan pemecah masalah yang tak kenal lelah, pemikir kreatif, dan pembangun yang bersemangat yang disatukan oleh misi untuk merevolusi keuangan. Jika Anda didorong oleh tantangan dan terinspirasi oleh potensi blockchain, peluang penentu karier Anda berikutnya menanti di CryptoVerse.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3 mt-8">
            {openPositions.map((position) => (
              <Card key={position.title} className="text-left bg-card/60 backdrop-blur-lg border-border/50 shadow-xl transform-gpu transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2 hover:border-primary/50">
                <CardHeader>
                  <CardTitle>{position.title}</CardTitle>
                  <CardDescription>{position.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{position.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
           <div className="text-center mt-8">
              <Button size="lg" className="shadow-[0_0_15px_hsla(var(--primary),0.3)] hover:shadow-[0_0_25px_hsla(var(--primary),0.5)] transition-shadow">Jelajahi Semua Peluang</Button>
           </div>
        </div>
      </div>
    </section>
  );
}