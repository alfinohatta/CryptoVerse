import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bitcoin, Wallet, Activity } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Bitcoin className="w-8 h-8 text-primary" />,
    title: "Spot & Margin Trading",
    description: "Access deep liquidity and trade dozens of digital assets with our high-performance matching engine, offering both spot and margin trading with competitive, transparent fees.",
    link: "#",
  },
  {
    icon: <Wallet className="w-8 h-8 text-primary" />,
    title: "Institutional-Grade Custody",
    description: "Secure your assets with our audited, multi-signature, and geographically distributed cold storage solutions, providing you with peace of mind and unparalleled protection.",
    link: "#",
  },
  {
    icon: <Activity className="w-8 h-8 text-primary" />,
    title: "Automated Yield Farming",
    description: "Maximize your returns without the complexity. Our platform automatically deploys your assets into audited, high-yield DeFi protocols to generate passive income for you.",
    link: "#",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
       <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">
            Our Services
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
            A Comprehensive Digital Asset Platform
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From your first trade to sophisticated institutional strategies, we provide a complete suite of services engineered for performance, security, and ease of use.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group transform-gpu transition-all duration-300 hover:-translate-y-2 border bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-primary/20"
            >
              <CardHeader className="gap-4 items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full w-min group-hover:bg-primary/20 transition-colors border shadow-inner">
                  {service.icon}
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow text-center">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0 text-center">
                <Link href={service.link} className="text-sm font-semibold text-primary mt-4 inline-block group-hover:underline">
                  Learn More →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
