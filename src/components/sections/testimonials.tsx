import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Gabriela R.",
    role: "Pengusaha E-niaga, Meksiko",
    text: "CryptoVerse mengubah cara saya berbisnis. Menerima pembayaran internasional dulunya merepotkan dengan biaya tinggi dan penantian lama. Sekarang, instan dan biayanya sangat rendah. Ini adalah alat fundamental untuk pertumbuhan saya.",
    avatar: "GR",
  },
  {
    name: "Lucas M.",
    role: "Analis Keuangan, Argentina",
    text: "Stabilitas mendapatkan imbal hasil dari dolar digital telah menjadi perisai terhadap devaluasi mata uang lokal. Platform CryptoVerse bersih, tarifnya kompetitif, dan saya merasa modal saya akhirnya bekerja untuk saya, dengan aman.",
    avatar: "LM",
  },
  {
    name: "Thiago A.",
    role: "Pengembang Perangkat Lunak, Peru",
    text: "Sebagai seorang pengembang, saya menghargai produk yang dibuat dengan baik. API-nya kuat, didokumentasikan dengan baik, dan sangat mudah diintegrasikan untuk bot perdagangan saya. Keandalan platform ini adalah yang terbaik, bahkan selama volatilitas puncak.",
    avatar: "TA",
  },
  {
    name: "Valentina C.",
    role: "Mahasiswa, Argentina",
    text: "Memulai kripto terasa luar biasa, tetapi sumber daya pendidikan dan aplikasi intuitif CryptoVerse membuatnya sederhana. Saya melakukan investasi pertama saya dengan percaya diri dan sekarang saya sedang membangun masa depan saya.",
    avatar: "VC",
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-background py-24 md:py-32 relative overflow-hidden">
        <div
        className="absolute inset-0 -z-10 opacity-15"
        style={{
          backgroundImage: 'radial-gradient(at 0% 0%, hsla(var(--primary), 0.3) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(var(--accent), 0.3) 0px, transparent 50%)',
          filter: 'blur(120px)',
          transform: 'perspective(1000px) scale(1.8)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">
            Suara Komunitas
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 2px 15px hsla(var(--primary), 0.1)' }}>
            Dipercaya oleh Pengguna di Seluruh Amerika Latin
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
            Temukan bagaimana individu dan bisnis di seluruh wilayah memanfaatkan CryptoVerse untuk mencapai kebebasan finansial, melakukan lindung nilai terhadap ketidakpastian, dan membangun masa depan yang mengutamakan digital.
          </p>
        </div>

        <Carousel
          opts={{ align: "start" }}
          className="w-full max-w-5xl mx-auto mt-16"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
                return (
                    <CarouselItem key={index} className="md:basis-1/2">
                        <div className="p-2 h-full">
                        <Card className="flex flex-col justify-between h-full bg-card/60 backdrop-blur-lg border-border/50 shadow-xl transform-gpu transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1">
                            <CardContent className="pt-6 text-lg">
                            <p className="text-muted-foreground italic [text-wrap:balance]">
                                "{testimonial.text}"
                            </p>
                            </CardContent>
                            <div className="flex items-center gap-4 p-6 pt-0">
                                <Avatar className="border-2 border-primary/50 shadow-inner">
                                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </Card>
                        </div>
                    </CarouselItem>
                )
            })}
          </CarouselContent>
          <CarouselPrevious className="translate-x-[-50%] lg:translate-x-[-150%] bg-background/50 backdrop-blur-sm" />
          <CarouselNext className="translate-x-[50%] lg:translate-x-[150%] bg-background/50 backdrop-blur-sm" />
        </Carousel>
      </div>
    </section>
  );
}