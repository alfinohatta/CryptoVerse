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
  transferAmount: z.coerce.number().positive("Must be a positive number"),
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
    // This is a placeholder. A real implementation would call an API.
    alert("This feature is for demonstration purposes only.");
  }

  return (
    <section id="transfer-simulator" className="py-24 md:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">
            Frictionless Global Payments
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
            The Future of Cross-Border Commerce
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
           Traditional remittance systems are slow, expensive, and opaque. Our network leverages crypto for near-instant settlement and radical transparency. Use the simulator to see how much you could save on your next international transfer.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-1">
          <Card className="shadow-2xl shadow-primary/10 border-primary/20 bg-card/70 backdrop-blur-lg">
            <CardHeader>
              <CardTitle>Transfer Cost Estimator</CardTitle>
              <CardDescription>Get a real-time quote for your international transfer. See the savings and speed of crypto-powered payments firsthand.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                          <FormLabel>You Send</FormLabel>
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
                          <FormLabel>Recipient Gets</FormLabel>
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
                        <FormLabel>Amount to Send</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="100000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" size="lg">
                    Calculate Transfer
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
