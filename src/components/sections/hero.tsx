import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black backdrop-blur-sm" />
       <div
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, hsla(var(--primary), 0.25) 0px, transparent 40%), radial-gradient(circle at 20% 80%, hsla(var(--accent), 0.25) 0px, transparent 50%), radial-gradient(circle at 80% 30%, hsla(var(--primary), 0.25) 0px, transparent 50%)',
          filter: 'blur(100px) saturate(2)',
          transform: 'perspective(1000px) rotateX(20deg) scale(1.5)',
        }}
      />
       <div
        className="absolute inset-0 -z-20 opacity-20"
        style={{
          backgroundImage: 'repeating-conic-gradient(from 45deg, hsla(var(--primary), 0.1) 0% 5%, transparent 5% 10%)',
          maskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 50%, transparent 100%)',
        }}
      />

      <div className="relative z-10 container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-8">
          <div
            className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-white/80"
            style={{ textShadow: '0 0 25px hsla(var(--primary), 0.4), 0 0 50px hsla(var(--accent), 0.3)' }}
          >
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl !leading-[1.15]">
              Gerbang Anda Menuju Ekonomi Digital
            </h1>
          </div>
          <p className="max-w-[700px] text-lg md:text-xl text-neutral-300 [text-wrap:balance]">
            CryptoVerse adalah platform utama bagi Amerika Latin untuk membeli, menjual, dan mengelola aset digital secara aman. Kami memberdayakan Anda untuk menavigasi masa depan keuangan dengan percaya diri dan mudah.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_hsla(var(--primary),0.5)] hover:shadow-[0_0_30px_hsla(var(--primary),0.7)] transition-all duration-300 transform hover:scale-105">
              Buat Akun Anda
            </Button>
            <Button size="lg" variant="secondary" className="shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105">
              Temukan Layanan Kami
            </Button>
          </div>
        </div>
      </div>
       <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}