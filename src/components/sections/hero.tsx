import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-background");

  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Enter the CryptoVerse
          </h1>
          <p className="max-w-[700px] text-lg md:text-xl text-neutral-200">
            Explore a universe of digital assets with interactive 3D models. Buy, sell, and invest in cryptocurrencies with our seamless platform.
          </p>
          <div>
            <Button size="lg" variant="secondary" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Explore Collections
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
