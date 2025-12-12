import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Explorer",
    price: "$0",
    period: "/bulan",
    description: "Untuk pendatang baru yang memulai perjalanan mereka ke aset digital.",
    features: [
      { text: "Perdagangan bulanan hingga $1.000", included: true },
      { text: "Dompet multi-koin yang aman", included: true },
      { text: "Akses ke 20+ mata uang kripto", included: true },
      { text: "Dukungan forum komunitas", included: true },
      { text: "Alat charting canggih", included: false },
      { text: "Antrian dukungan prioritas", included: false },
    ],
    cta: "Mulai Menjelajah",
    isPopular: false,
  },
  {
    name: "Trader Pro",
    price: "$29",
    period: "/bulan",
    description: "Untuk pedagang aktif yang menuntut kinerja dan alat canggih.",
    features: [
      { text: "Volume perdagangan tak terbatas", included: true },
      { text: "Analitik & pelaporan portofolio canggih", included: true },
      { text: "Akses penuh ke semua 50+ aset digital", included: true },
      { text: "Dukungan email & obrolan prioritas", included: true },
      { text: "Biaya perdagangan yang lebih rendah (0.1% pembuat / 0.2% pengambil)", included: true },
      { text: "Akses API untuk bot perdagangan", included: true },
    ],
    cta: "Tingkatkan ke Pro",
    isPopular: true,
  },
  {
    name: "Institutional Prime",
    price: "Kustom",
    period: "",
    description: "Solusi yang disesuaikan untuk dana, kantor keluarga, dan bisnis.",
    features: [
      { text: "Manajer akun khusus & jalur dukungan 24/7", included: true },
      { text: "API throughput tinggi & konektivitas FIX", included: true },
      { text: "Meja eksekusi OTC (Over-the-Counter)", included: true },
      { text: "Solusi penyimpanan dan sub-akun yang dipesan lebih dahulu", included: true },
      { text: "Pelaporan kepatuhan dan audit khusus", included: true },
      { text: "Likuiditas dalam dan perdagangan blok", included: true },
    ],
    cta: "Hubungi Penjualan Institusional",
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-secondary/30 relative py-24 md:py-32 overflow-hidden">
       <div
        className="absolute inset-0 -z-10 opacity-15"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, hsla(var(--primary), 0.25), transparent 70%)',
          filter: 'blur(150px) saturate(2)',
          transform: 'perspective(1000px) scale(1.6)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">Paket Harga</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 2px 20px hsla(var(--primary), 0.1)' }}>
            Sebuah Rencana untuk Setiap Ambisi
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
            Pilih rencana yang selaras dengan tujuan keuangan Anda. Kami menawarkan harga yang lugas dan transparan tanpa biaya tersembunyi, yang dirancang untuk semua orang mulai dari investor biasa hingga pembangkit tenaga listrik institusional.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-md grid-cols-1 gap-8 lg:max-w-5xl lg:grid-cols-3 items-start [perspective:1500px]">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col transition-all duration-300 border ${plan.isPopular ? 'border-primary shadow-2xl shadow-primary/30 -translate-y-4 bg-card' : 'bg-card/50 backdrop-blur-lg hover:shadow-xl hover:bg-card/70'}`} style={{ transformStyle: 'preserve-3d', transform: plan.isPopular ? 'rotateY(0deg)' : 'rotateY(-5deg) rotateX(2deg)' }}>
               <div className="transform-gpu transition-transform duration-500 hover:scale-[1.03]">
              {plan.isPopular && <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold rounded-t-lg">Paling Populer</div>}
              <CardHeader className="pt-8">
                <CardTitle className="text-3xl font-bold">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div>
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-center gap-3">
                      {feature.included ? <Check className="h-5 w-5 text-primary" /> : <X className="h-5 w-5 text-muted-foreground/50" />}
                      <span className={!feature.included ? 'text-muted-foreground/80' : ''}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-4">
                <Button className="w-full" size="lg" variant={plan.isPopular ? "default" : "outline"}>{plan.cta}</Button>
              </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}