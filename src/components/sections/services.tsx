import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bitcoin, Wallet, Activity, ArrowRightLeft } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Bitcoin className="w-8 h-8 text-primary" />,
    title: "Cryptocurrency Trading",
    description: "Instantly buy and sell dozens of cryptocurrencies and stablecoins with competitive, transparent rates and a user-friendly interface designed for speed and reliability.",
    link: "#",
  },
  {
    icon: <Wallet className="w-8 h-8 text-primary" />,
    title: "Secure Digital Wallets",
    description: "Safely store your digital assets in our multi-currency digital wallets, protected by top-tier security measures including multi-factor authentication and cold storage.",
    link: "#",
  },
  {
    icon: <Activity className="w-8 h-8 text-primary" />,
    title: "Passive Yield Earning",
    description: "Put your assets to work. Earn competitive, passive yields on your digital dollars and other select stablecoins without the complexity of traditional DeFi protocols.",
    link: "#",
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">A Complete Suite of Crypto Solutions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide a comprehensive set of tools and services to help you navigate the world of digital assets, from your first trade to advanced investment strategies.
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
