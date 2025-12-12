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
    name: "Marco V.",
    role: "Importer/Exporter, Mexico",
    text: "The cross-border payment simulation is what sold me. What used to take days and cost a fortune now settles in minutes. CryptoVerse has become indispensable for my international operations.",
    avatar: "MV",
  },
  {
    name: "Isabella F.",
    role: "Freelance Designer, Argentina",
    text: "As a freelancer, protecting my earnings from inflation is my top priority. The automated yield farming on CryptoVerse gives me peace of mind and a competitive return, all on a platform I trust.",
    avatar: "IF",
  },
  {
    name: "Sofia L.",
    role: "Day Trader, Peru",
    text: "The performance of the trading engine is phenomenal. I can execute my strategies with precision, even in the most volatile market conditions. The low fees are a significant bonus.",
    avatar: "SL",
  },
  {
    name: "Javier P.",
    role: "Tech Startup Founder, Argentina",
    text: "We needed a reliable way to manage our treasury. CryptoVerse's custody solution gave us the security of institutional-grade cold storage with the flexibility our business requires. Their support is world-class.",
    avatar: "JP",
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            From Our Users
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Real Results from Real People
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our greatest measure of success is the success of our users. Here's what entrepreneurs, investors, and businesses across Latin America are saying about their experience with CryptoVerse.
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
