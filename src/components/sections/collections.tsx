"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const tokens = [
  { name: "Bitcoin", symbol: "BTC", description: "The original decentralized digital currency, engineered as a peer-to-peer electronic cash system and a robust store of value." },
  { name: "Ethereum", symbol: "ETH", description: "The foundational smart contract platform enabling decentralized applications (dApps) and the vast ecosystem of Web3." },
  { name: "USD Coin", symbol: "USDC", description: "A highly regulated, fully-backed stablecoin offering a reliable 1:1 peg to the US Dollar, ideal for trading and commerce." },
  { name: "Solana", symbol: "SOL", description: "A high-performance blockchain renowned for its incredible speed and low transaction costs, built for scalable dApps." },
  { name: "Chainlink", symbol: "LINK", description: "A decentralized oracle network that securely connects smart contracts with real-world data, enabling advanced on-chain logic." },
  { name: "Uniswap", symbol: "UNI", description: "A leading decentralized exchange (DEX) protocol that facilitates automated, non-custodial token swaps for thousands of users." },
];

export default function Collections() {
  return (
    <section id="collections" className="bg-background relative py-24 md:py-32">
       <div className="absolute -top-1/4 left-0 w-full h-full bg-gradient-to-br from-accent/5 via-transparent to-transparent -rotate-45" />
       <div className="absolute -bottom-1/4 right-0 w-full h-full bg-gradient-to-tl from-primary/5 via-transparent to-transparent rotate-45" />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">
            Curated Digital Assets
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
            Access the Pillars of the Digital Economy
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide access to a meticulously curated selection of premier digital assets. Each asset undergoes a rigorous due diligence process to ensure it meets our high standards for security, liquidity, and long-term ecosystem value.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 mt-12">
          {tokens.map((token) => {
            return (
              <Card
                key={token.symbol}
                className="group text-center flex flex-col justify-between transform-gpu transition-all duration-300 hover:-translate-y-2 border bg-card/50 backdrop-blur-md shadow-lg hover:shadow-primary/20"
              >
                <CardHeader>
                  <CardTitle className="mt-4 text-2xl font-bold">{token.name} ({token.symbol})</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{token.description}</CardDescription>
                </CardContent>
                 <div className="p-6 pt-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-semibold text-primary">
                      Trade {token.symbol} →
                    </span>
                  </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
