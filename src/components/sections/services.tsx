import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, ShieldCheck, TrendingUp } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "High-Velocity Trading",
    description: "Execute complex trading strategies with our low-latency matching engine, designed for high-frequency performance and reliability, ensuring your orders are filled with precision.",
    link: "#",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Fortified Asset Custody",
    description: "Benefit from our institutional-grade security, featuring multi-layer protection with MPC technology and audited cold storage solutions, safeguarding your assets against all vectors.",
    link: "#",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
    title: "Automated Yield Strategies",
    description: "Effortlessly grow your portfolio. Our platform offers access to curated, risk-assessed DeFi yield opportunities, allowing you to generate returns without constant management.",
    link: "#",
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            Core Features
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Engineered for Financial Excellence
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our platform provides a seamlessly integrated suite of powerful financial tools, each designed to deliver unmatched performance, security, and strategic advantage in the digital asset market.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {services.map((service) => (
            <Card key={service.title} className="group transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 border-transparent bg-gradient-to-br from-card to-secondary/50">
              <CardHeader className="gap-4">
                <div className="p-3 bg-primary/10 rounded-full w-min group-hover:bg-primary/20 transition-colors">
                  {service.icon}
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <Link href={service.link} className="text-sm font-semibold text-primary mt-4 inline-block group-hover:underline">
                  Discover Feature →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
