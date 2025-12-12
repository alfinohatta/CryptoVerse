"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { handleGenerateSummary } from "@/app/actions";

const tokens = [
  { name: "Bitcoin", symbol: "BTC", imageId: "token-btc" },
  { name: "Ethereum", symbol: "ETH", imageId: "token-eth" },
  { name: "Solana", symbol: "SOL", imageId: "token-sol" },
  { name: "Cardano", symbol: "ADA", imageId: "token-ada" },
  { name: "Tether", symbol: "USDT", imageId: "token-usdt" },
  { name: "Dogecoin", symbol: "DOGE", imageId: "token-doge" },
];

type Token = (typeof tokens)[0];

export default function Collections() {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const onGenerateSummary = async (token: Token) => {
    setSelectedToken(token);
    setIsLoading(true);
    setSummary("");
    const result = await handleGenerateSummary(token.name);
    setIsLoading(false);
    if (result.success && result.data) {
      setSummary(result.data.summary);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
      setSelectedToken(null);
    }
  };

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
            Explore and learn about various cryptocurrencies. Click to get an
            AI-generated summary for any token.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
          {tokens.map((token) => {
            const image = PlaceHolderImages.find((img) => img.id === token.imageId);
            return (
              <Card
                key={token.symbol}
                className="text-center flex flex-col justify-between"
              >
                <CardHeader>
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={token.name}
                      width={80}
                      height={80}
                      className="mx-auto rounded-full"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <CardTitle className="mt-4">{token.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{token.symbol}</p>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => onGenerateSummary(token)}
                    className="w-full"
                    variant="outline"
                  >
                    Generate Summary
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>

      <Dialog
        open={!!selectedToken}
        onOpenChange={(isOpen) => !isOpen && setSelectedToken(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isLoading
                ? "Generating Summary..."
                : `Summary for ${selectedToken?.name}`}
            </DialogTitle>
          </DialogHeader>
          <DialogDescription className="min-h-[100px]">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              summary
            )}
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </section>
  );
}
