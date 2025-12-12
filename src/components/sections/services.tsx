import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bitcoin, Wallet, Activity } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Bitcoin className="w-8 h-8 text-primary" />,
    title: "Perdagangan Spot & Margin",
    description: "Akses likuiditas mendalam dan perdagangkan puluhan aset digital dengan mesin pencocokan kinerja tinggi kami, menawarkan perdagangan spot dan margin dengan biaya yang kompetitif dan transparan.",
    link: "#",
  },
  {
    icon: <Wallet className="w-8 h-8 text-primary" />,
    title: "Penyimpanan Tingkat Institusional",
    description: "Amankan aset Anda dengan solusi penyimpanan dingin kami yang diaudit, multi-tanda tangan, dan terdistribusi secara geografis, memberi Anda ketenangan pikiran dan perlindungan yang tak tertandingi.",
    link: "#",
  },
  {
    icon: <Activity className="w-8 h-8 text-primary" />,
    title: "Pertanian Hasil Otomatis",
    description: "Maksimalkan pengembalian Anda tanpa kerumitan. Platform kami secara otomatis menyebarkan aset Anda ke dalam protokol DeFi yang diaudit dan menghasilkan keuntungan tinggi untuk menghasilkan pendapatan pasif bagi Anda.",
    link: "#",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-background">
        <div
        className="absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 0%, hsla(var(--primary), 0.25), transparent 50%), radial-gradient(circle at 50% 100%, hsla(var(--accent), 0.25), transparent 50%)',
          filter: 'blur(120px)',
          transform: 'perspective(1200px) rotateX(15deg) scale(1.2)',
        }}
      />
       <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">
            Layanan Kami
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 2px 15px hsla(var(--primary), 0.1)' }}>
            Platform Aset Digital yang Komprehensif
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
            Dari perdagangan pertama Anda hingga strategi institusional yang canggih, kami menyediakan rangkaian layanan lengkap yang direkayasa untuk kinerja, keamanan, dan kemudahan penggunaan.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group transform-gpu transition-all duration-300 hover:-translate-y-2 border bg-card/60 backdrop-blur-lg shadow-xl hover:shadow-primary/20"
              style={{ perspective: '1000px' }}
            >
              <div className="transform-gpu transition-transform duration-500 group-hover:rotate-y-3 group-hover:scale-105">
                <CardHeader className="gap-4 items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full w-min group-hover:bg-primary/20 transition-colors border shadow-inner group-hover:shadow-primary/30">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center">
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0 text-center">
                  <Link href={service.link} className="text-sm font-semibold text-primary mt-4 inline-block group-hover:underline">
                    Pelajari Lebih Lanjut →
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}