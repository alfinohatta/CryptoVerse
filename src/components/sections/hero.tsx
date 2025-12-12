import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center justify-center text-center text-white overflow-hidden" style={{ perspective: '1200px' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
      <div 
        className="absolute inset-0 bg-transparent"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, hsla(var(--primary), 0.1), transparent 70%)',
        }}
      />

      <div className="relative z-10 container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-8" style={{ transform: 'rotateX(15deg) translateZ(100px)' }}>
          <div 
            className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white"
            style={{ textShadow: '0 2px 15px hsla(var(--primary), 0.5), 0 0 5px white' }}
          >
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl !leading-[1.15]">
              Your Gateway to the Digital Economy
            </h1>
          </div>
          <p className="max-w-[700px] text-lg md:text-xl text-neutral-200">
            CryptoVerse is the premier platform for Latin America to securely buy, sell, and manage digital assets. We empower you to navigate the future of finance with confidence and ease.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_4px_15px_hsla(var(--primary),0.4),0_0_0_2px_hsla(var(--primary),0.6)] hover:shadow-[0_6px_20px_hsla(var(--primary),0.5),0_0_0_2px_hsla(var(--primary),0.8)] transition-all duration-300">
              Create Your Account
            </Button>
            <Button size="lg" variant="secondary" className="shadow-lg hover:shadow-xl transition-shadow">
              Discover Our Services
            </Button>
          </div>
        </div>
      </div>
       <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
