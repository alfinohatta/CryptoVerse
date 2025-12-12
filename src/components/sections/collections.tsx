"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const tokens = [
  { name: "Bitcoin", symbol: "BTC", description: "The original digital gold and the most secure, decentralized monetary network in history. A proven store of value." },
  { name: "Ethereum", symbol: "ETH", description: "The global settlement layer for decentralized applications, powering the next generation of the internet (Web3)." },
  { name: "USD Coin", symbol: "USDC", description: "A regulated, fully-reserved digital dollar, providing a stable bridge between fiat and the crypto economy." },
  { name: "Solana", symbol: "SOL", description: "A high-performance blockchain designed for scale, enabling developers to build crypto apps for mass adoption." },
  { name: "Avalanche", symbol: "AVAX", description: "An open, programmable smart contracts platform for decentralized applications with near-instant transaction finality." },
  { name: "Aave", symbol: "AAVE", description: "A leading decentralized liquidity protocol where users can lend, borrow, and earn interest on crypto assets." },
];

export default function Collections() {
  return (
    <section id="collections" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            Vetted Digital Assets
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Explore the Digital Asset Landscape
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our listings undergo a rigorous diligence process, focusing on liquidity, security, and long-term utility. We provide access to premier assets that form the backbone of the decentralized economy.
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
