import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Your Gateway to the Digital Economy
          </h1>
          <p className="max-w-[700px] text-lg md:text-xl text-neutral-200">
            CryptoVerse is the premier platform for Latin America to securely buy, sell, and manage digital assets. We empower you to navigate the future of finance with confidence and ease.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Create Your Account
            </Button>
            <Button size="lg" variant="secondary">
              Discover Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
