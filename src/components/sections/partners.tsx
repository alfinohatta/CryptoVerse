import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const partnerIds = [
  "partner-logo-1",
  "partner-logo-2",
  "partner-logo-3",
  "partner-logo-4",
  "partner-logo-5",
];

export default function Partners() {
  const partners = PlaceHolderImages.filter(img => partnerIds.includes(img.id));

  return (
    <section id="partners" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Trusted by Industry Leaders
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We partner with leading companies in the finance and technology sectors to bring you a secure and robust platform.
          </p>
        </div>
        <div className="mx-auto mt-12">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
            {partners.map(partner => (
              <div key={partner.id} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                <Image
                  src={partner.imageUrl}
                  alt={partner.description}
                  width={160}
                  height={40}
                  className="object-contain"
                  data-ai-hint={partner.imageHint}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
