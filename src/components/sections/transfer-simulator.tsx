"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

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

const formSchema = z.object({
  sourceCountry: z.string().min(2, "Required"),
  destinationCountry: z.string().min(2, "Required"),
  sourceCurrency: z.string().min(3, "Required").max(4),
  destinationCurrency: z.string().min(3, "Required").max(4),
  transferAmount: z.coerce.number().positive("Must be positive"),
});

type FormData = z.infer<typeof formSchema>;

export default function TransferSimulator() {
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
    alert("This feature is currently not available.");
  }

  return (
    <section id="transfer-simulator">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            Simulator
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Cross-Border Transfer Simulator
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Use our tool to get an estimate for your international
            transfers, including fees and conversion rates.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-1">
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
                  <Button type="submit" className="w-full">
                    Simulate Transfer
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
