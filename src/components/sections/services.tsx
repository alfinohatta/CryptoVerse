import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, ShieldCheck, TrendingUp } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "High-Velocity Trading",
    description: "Execute trades with sub-millisecond latency on our high-throughput matching engine. Access deep order books and diverse asset pairs with a professional-grade interface.",
    link: "#",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Fortified Asset Custody",
    description: "Your assets are secured with MPC-CMP technology and multi-layered cold storage protocols. Our systems undergo continuous audits to ensure uncompromising protection.",
    link: "#",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
    title: "Algorithmic Yield Strategies",
    description: "Put your capital to work. Our platform integrates with rigorously vetted DeFi protocols, allowing you to access sophisticated, automated yield strategies with a single click.",
    link: "#",
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Core Capabilities</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Institutional-Grade Financial Tools</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide a holistic ecosystem for digital asset management. Our services are meticulously engineered to deliver superior performance, ironclad security, and intelligent automation.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {services.map((service) => (
            <Card key={service.title} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
              <CardHeader className="gap-4">
                {service.icon}
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <Link href={service.link} className="text-sm font-semibold text-primary mt-4 inline-block hover:underline">
                  Explore Feature →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
