"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { handleSimulateTransfer } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { CrossBorderTransferSimulatorOutput } from "@/ai/flows/cross-border-transfer-simulator";

const formSchema = z.object({
  sourceCountry: z.string().min(2, "Required"),
  destinationCountry: z.string().min(2, "Required"),
  sourceCurrency: z.string().min(3, "Required").max(4),
  destinationCurrency: z.string().min(3, "Required").max(4),
  transferAmount: z.coerce.number().positive("Must be positive"),
});

type FormData = z.infer<typeof formSchema>;

export default function TransferSimulator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CrossBorderTransferSimulatorOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sourceCountry: "Argentina",
      destinationCountry: "Mexico",
      sourceCurrency: "ARS",
      destinationCurrency: "MXN",
      transferAmount: 100000,
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setResult(null);
    const response = await handleSimulateTransfer(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "Simulation Failed",
        description: response.error,
      });
    }
  }

  return (
    <section id="transfer-simulator">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            AI Simulator
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Cross-Border Transfer Simulator
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Use our AI-powered tool to get an estimate for your international
            transfers, including fees and conversion rates.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Enter Transfer Details</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="sourceCountry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>From Country</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Argentina" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="destinationCountry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>To Country</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Mexico" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="sourceCurrency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>From Currency</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., ARS" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="destinationCurrency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>To Currency</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., MXN" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="transferAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Amount</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 1000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Simulate Transfer
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Simulation Result</CardTitle>
              <CardDescription>
                Estimated details for your transfer.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
              {isLoading ? (
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              ) : result ? (
                <div className="space-y-4 text-sm w-full">
                    <div className="font-semibold text-lg">Transfer Summary</div>
                    <p className="text-muted-foreground">{result.transferSummary}</p>
                    <div className="border-t pt-4 mt-4 space-y-2">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Estimated Fees:</span>
                            <span className="font-medium">{new Intl.NumberFormat('en-US', { style: 'currency', currency: form.getValues('sourceCurrency') }).format(result.estimatedFees)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Conversion Rate:</span>
                            <span className="font-medium">1 {form.getValues('sourceCurrency')} ≈ {result.conversionRate.toFixed(6)} {form.getValues('destinationCurrency')}</span>
                        </div>
                    </div>
                </div>
              ) : (
                <p className="text-muted-foreground">
                  Your simulation results will appear here.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
