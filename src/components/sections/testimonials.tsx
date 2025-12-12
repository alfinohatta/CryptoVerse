import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Carlos R.",
    role: "Software Developer, Mexico",
    avatarId: "avatar-1",
    text: "CryptoVerse made my first crypto investment a breeze. The 3D visuals are not just cool, they're actually helpful for understanding the ecosystem. Highly recommended!",
  },
  {
    name: "Sofia L.",
    role: "Freelancer, Argentina",
    avatarId: "avatar-2",
    text: "The cross-border transfer simulator is a game-changer. I can finally predict fees and rates accurately before sending money abroad. The integration with Buenbit is seamless.",
  },
  {
    name: "Mateo G.",
    role: "Day Trader, Peru",
    avatarId: "avatar-3",
    text: "As an active trader, I need a platform that's fast and reliable. CryptoVerse delivers. The AI summaries for new tokens save me hours of research time each week.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            Testimonials
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            What Our Users Say
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Hear from real people who use CryptoVerse to manage their digital assets.
          </p>
        </div>

        <Carousel
          opts={{ align: "start" }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
                const avatar = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
                return (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1 h-full">
                        <Card className="flex flex-col justify-between h-full">
                            <CardContent className="pt-6">
                            <p className="text-muted-foreground">
                                "{testimonial.text}"
                            </p>
                            </CardContent>
                            <div className="flex items-center gap-4 p-6 pt-0">
                                <Avatar>
                                    {avatar && <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />}
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </Card>
                        </div>
                    </CarouselItem>
                )
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
