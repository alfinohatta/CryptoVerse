import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Careers() {
  const careersImage = PlaceHolderImages.find(img => img.id === 'careers-image');
  
  return (
    <section id="careers">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {careersImage && (
            <div className="flex justify-center">
              <Image
                src={careersImage.imageUrl}
                alt={careersImage.description}
                width={600}
                height={400}
                className="rounded-xl object-cover"
                data-ai-hint={careersImage.imageHint}
              />
            </div>
          )}
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Careers</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Join Our Team
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a passionate team of builders, designers, and strategists on a mission to make digital finance accessible to everyone. If you're excited about the future of crypto, we'd love to hear from you.
            </p>
            <Button>View Open Positions</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
