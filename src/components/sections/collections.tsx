"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const tokens = [
  { name: "Bitcoin", symbol: "BTC", description: "The bedrock of the digital economy, serving as a decentralized store of value and a hedge against inflation." },
  { name: "Ethereum", symbol: "ETH", description: "The world computer, a global, open-source platform for decentralized applications and the engine of DeFi and NFTs." },
  { name: "USD Coin", symbol: "USDC", description: "A fully reserved digital dollar, offering stability and seamless integration between traditional and crypto finance." },
  { name: "Chainlink", symbol: "LINK", description: "The essential oracle network that securely connects smart contracts to real-world data, events, and payments." },
  { name: "Polygon", symbol: "MATIC", description: "A Layer-2 scaling solution for Ethereum, enabling faster transactions and lower fees for a thriving dApp ecosystem." },
  { name: "Uniswap", symbol: "UNI", description: "A leading decentralized exchange (DEX) protocol that facilitates automated, permissionless token swaps." },
];

export default function Collections() {
  return (
    <section id="collections" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            Curated Token Collections
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Navigate the Digital Asset Frontier
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide access to a thoughtfully selected portfolio of digital assets, from foundational protocols to innovative DeFi legos. Discover the technology and utility shaping the future of finance.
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
