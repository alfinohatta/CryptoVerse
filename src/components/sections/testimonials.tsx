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
    name: "Gabriela R.",
    role: "E-commerce Entrepreneur, Mexico",
    text: "CryptoVerse transformed how I do business. Receiving international payments used to be a headache of high fees and long waits. Now, it's instant and incredibly low-cost. It's a fundamental tool for my growth.",
    avatar: "GR",
  },
  {
    name: "Lucas M.",
    role: "Financial Analyst, Argentina",
    text: "The stability of earning yield on digital dollars has been a shield against local currency devaluation. CryptoVerse's platform is clean, the rates are competitive, and I feel my capital is finally working for me, securely.",
    avatar: "LM",
  },
  {
    name: "Thiago A.",
    role: "Software Developer, Peru",
    text: "As a developer, I appreciate a well-built product. The API is robust, well-documented, and was a breeze to integrate for my trading bot. The platform's reliability is top-notch, even during peak volatility.",
    avatar: "TA",
  },
  {
    name: "Valentina C.",
    role: "University Student, Argentina",
    text: "Getting started in crypto felt overwhelming, but CryptoVerse's educational resources and intuitive app made it simple. I made my first investment with confidence and now I'm building for my future.",
    avatar: "VC",
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-secondary/50 py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">
            Community Voices
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
            Trusted by Users Across Latin America
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Discover how individuals and businesses across the region are leveraging CryptoVerse to achieve financial freedom, hedge against uncertainty, and build a digital-first future.
          </p>
        </div>

        <Carousel
          opts={{ align: "start" }}
          className="w-full max-w-5xl mx-auto mt-16"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
                return (
                    <CarouselItem key={index} className="md:basis-1/2">
                        <div className="p-2 h-full">
                        <Card className="flex flex-col justify-between h-full bg-card/60 backdrop-blur-sm border-border/50 shadow-lg">
                            <CardContent className="pt-6 text-lg">
                            <p className="text-muted-foreground italic">
                                "{testimonial.text}"
                            </p>
                            </CardContent>
                            <div className="flex items-center gap-4 p-6 pt-0">
                                <Avatar className="border-2 border-primary/50">
                                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </Card>
                        </div>
                    </CarouselItem>
                )
            })}
          </CarouselContent>
          <CarouselPrevious className="translate-x-[-50%] lg:translate-x-[-150%]" />
          <CarouselNext className="translate-x-[50%] lg:translate-x-[150%]" />
        </Carousel>
      </div>
    </section>
  );
}
