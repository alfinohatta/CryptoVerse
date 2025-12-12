import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function About() {
  const aboutImage = PlaceHolderImages.find(img => img.id === "about-image");

  return (
    <section id="about" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">About Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Your Portal to Digital Finance
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              CryptoVerse is a Latin American cryptocurrency exchange and investment platform that lets users buy, sell, and invest in cryptocurrencies and digital assets with an intuitive interface. We bring the world of crypto to life with interactive 3D visualizations.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Headquartered in Argentina and operating in Argentina, Peru, and Mexico, CryptoVerse (in partnership with Buenbit) supports dozens of tokens and stablecoins, offering features like crypto trading, digital wallets, cross-border transfers, and yield-earning on digital dollars.
            </p>
          </div>
          {aboutImage && (
            <div className="flex justify-center">
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={600}
                height={400}
                className="overflow-hidden rounded-xl object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
