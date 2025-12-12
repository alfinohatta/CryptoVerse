import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            The Future of Finance, Forged in LatAm
          </h1>
          <p className="max-w-[700px] text-lg md:text-xl text-neutral-200">
            CryptoVerse delivers institutional-grade tools in a radically simple platform, empowering you to command your financial future in Latin America and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Activate Your Account
            </Button>
            <Button size="lg" variant="secondary">
              Explore Platform
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
