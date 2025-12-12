
export default function About() {
  return (
    <section id="about" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-1 lg:gap-16 items-center">
          <div className="space-y-4 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">About Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Your Portal to Digital Finance
            </h2>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              CryptoVerse is a Latin American cryptocurrency exchange and investment platform that lets users buy, sell, and invest in cryptocurrencies and digital assets with an intuitive interface. We bring the world of crypto to life with interactive 3D visualizations.
            </p>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Headquartered in Argentina and operating in Argentina, Peru, and Mexico, CryptoVerse (in partnership with Buenbit) supports dozens of tokens and stablecoins, offering features like crypto trading, digital wallets, cross-border transfers, and yield-earning on digital dollars.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
