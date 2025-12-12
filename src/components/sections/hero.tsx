import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[length:100px_100px] [mask-image:linear-gradient(to_bottom,white_10%,transparent_100%)]" />

      <div className="relative z-10 container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6" style={{ transform: 'rotateX(10deg) translateZ(50px)' }}>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground !leading-[1.1]">
            Institutional-Grade Tools for the Digital Economy
          </h1>
          <p className="max-w-[700px] text-lg md:text-xl text-muted-foreground">
            CryptoVerse provides the most secure and comprehensive platform in Latin America for navigating the world of digital assets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="shadow-lg shadow-primary/30">
              Create Your Account
            </Button>
            <Button size="lg" variant="secondary" className="shadow-lg">
              Explore Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
