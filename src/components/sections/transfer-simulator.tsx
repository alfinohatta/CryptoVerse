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
    alert("Fitur ini hanya untuk tujuan demonstrasi.");
  }

  return (
    <section id="transfer-simulator" className="py-24 md:py-32 bg-background relative overflow-hidden">
       <div
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage: 'linear-gradient(135deg, hsla(var(--accent), 0.25) 0%, transparent 40%), linear-gradient(-135deg, hsla(var(--primary), 0.25) 60%, transparent 100%)',
          filter: 'blur(100px)',
          transform: 'perspective(1000px) scale(1.5) rotate(-10deg)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">
            Pembayaran Global Tanpa Hambatan
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 1px 20px hsla(var(--primary), 0.15)' }}>
            Masa Depan Perdagangan Lintas Batas
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
           Sistem pengiriman uang tradisional lambat, mahal, dan tidak transparan. Jaringan kami memanfaatkan kripto untuk penyelesaian yang hampir instan dan transparansi radikal. Gunakan simulator untuk melihat berapa banyak yang bisa Anda hemat pada transfer internasional Anda berikutnya.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-1">
          <Card className="shadow-2xl shadow-primary/10 border-border/20 bg-card/60 backdrop-blur-xl transform-gpu transition-all hover:shadow-primary/20" style={{ perspective: '1500px' }}>
            <div className="transform-gpu transition-transform duration-500 hover:rotate-x-1 hover:rotate-y-1">
              <CardHeader>
                <CardTitle>Estimator Biaya Transfer</CardTitle>
                <CardDescription>Dapatkan penawaran real-time untuk transfer internasional Anda. Lihat penghematan dan kecepatan pembayaran bertenaga kripto secara langsung.</CardDescription>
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
                            <FormLabel>Dari Negara</FormLabel>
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
                            <FormLabel>Ke Negara</FormLabel>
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
                            <FormLabel>Anda Mengirim</FormLabel>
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
                            <FormLabel>Penerima Menerima</FormLabel>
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
                          <FormLabel>Jumlah yang Dikirim</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="100000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full shadow-[0_0_15px_hsla(var(--primary),0.4)] hover:shadow-[0_0_25px_hsla(var(--primary),0.6)] transition-shadow" size="lg">
                      Hitung Transfer
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}