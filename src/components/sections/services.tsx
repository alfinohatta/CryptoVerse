import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bitcoin, Wallet, Activity } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Bitcoin className="w-8 h-8 text-primary" />,
    title: "Crypto Trading",
    description: "Buy and sell dozens of cryptocurrencies and stablecoins with competitive rates and a user-friendly interface.",
    link: "#",
  },
  {
    icon: <Wallet className="w-8 h-8 text-primary" />,
    title: "Digital Wallets",
    description: "Securely store your digital assets in our multi-currency digital wallets with top-tier security features.",
    link: "#",
  },
  {
    icon: <Activity className="w-8 h-8 text-primary" />,
    title: "Yield Earning",
    description: "Earn competitive yields on your digital dollars and other stablecoins. Put your assets to work for you.",
    link: "#",
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Explore the CryptoVerse Features</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide a comprehensive suite of tools and services to help you navigate the world of digital assets, from trading to earning.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {services.map((service) => (
            <Card key={service.title} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="gap-4">
                {service.icon}
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{service.description}</CardDescription>
                <Link href={service.link} className="text-sm font-semibold text-primary mt-4 inline-block hover:underline">
                  Learn More →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
