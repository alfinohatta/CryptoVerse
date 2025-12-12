import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Carlos R.",
    role: "Software Developer, Mexico",
    text: "CryptoVerse made my first crypto investment an absolute breeze. The platform is so intuitive. What used to feel intimidating now feels accessible and straightforward. Highly recommended!",
    avatar: "CR",
  },
  {
    name: "Sofia L.",
    role: "Freelance Designer, Argentina",
    text: "The cross-border transfer feature is a game-changer for me. I receive payments from international clients, and CryptoVerse gives me a fast, low-cost way to manage my earnings. The integration with Buenbit is seamless.",
    avatar: "SL",
  },
  {
    name: "Mateo G.",
    role: "Day Trader, Peru",
    text: "As an active trader, I need a platform that's fast, reliable, and has deep liquidity. CryptoVerse delivers on all fronts. The advanced charting tools and low latency execution give me the edge I need.",
    avatar: "MG",
  },
  {
    name: "Isabella P.",
    role: "Small Business Owner, Mexico",
    text: "Using stablecoins on CryptoVerse has simplified my business's finances. Managing payments and holding value without worrying about local currency fluctuations has been incredibly valuable.",
    avatar: "IP",
  }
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
            From the CryptoVerse Community
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Hear from real people in Latin America who use CryptoVerse to navigate the world of digital assets and build their financial future.
          </p>
        </div>

        <Carousel
          opts={{ align: "start" }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
                return (
                    <CarouselItem key={index} className="md:basis-1/2">
                        <div className="p-1 h-full">
                        <Card className="flex flex-col justify-between h-full">
                            <CardContent className="pt-6 text-lg">
                            <p className="text-muted-foreground">
                                "{testimonial.text}"
                            </p>
                            </CardContent>
                            <div className="flex items-center gap-4 p-6 pt-0">
                                <Avatar>
                                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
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
