"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const tokens = [
  { name: "Bitcoin", symbol: "BTC" },
  { name: "Ethereum", symbol: "ETH" },
  { name: "Solana", symbol: "SOL" },
  { name: "Cardano", symbol: "ADA" },
  { name: "Tether", symbol: "USDT" },
  { name: "Dogecoin", symbol: "DOGE" },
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
            Interactive Crypto Showcase
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Explore and learn about various cryptocurrencies.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
          {tokens.map((token) => {
            return (
              <Card
                key={token.symbol}
                className="text-center flex flex-col justify-between"
              >
                <CardHeader>
                  <CardTitle className="mt-4">{token.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{token.symbol}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
