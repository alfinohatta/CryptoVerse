"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const tokens = [
  { name: "Bitcoin", symbol: "BTC", description: "The original cryptocurrency, a decentralized digital store of value." },
  { name: "Ethereum", symbol: "ETH", description: "A platform for decentralized applications and smart contracts." },
  { name: "Solana", symbol: "SOL", description: "A high-performance blockchain supporting scalable dApps." },
  { name: "Cardano", symbol: "ADA", description: "A proof-of-stake blockchain focused on sustainability and scalability." },
  { name: "Tether", symbol: "USDT", description: "A stablecoin pegged to the value of the US Dollar." },
  { name: "Dogecoin", symbol: "DOGE", description: "An open-source, peer-to-peer digital currency, favored by Shiba Inus worldwide." },
];

export default function Collections() {
  return (
    <section id="collections" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            Token Collections
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Explore the Digital Asset Universe
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Dive deep into a curated selection of leading cryptocurrencies. Learn about their unique properties and potential.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mt-12">
          {tokens.map((token) => {
            return (
              <Card
                key={token.symbol}
                className="text-center flex flex-col justify-between"
              >
                <CardHeader>
                  <CardTitle className="mt-4">{token.name} ({token.symbol})</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{token.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
