
export default function Partners() {
  const partnerLogos = ["Blockguard", "Andean Fintech", "Latam Secure", "PagoDigital", "Innova Capital"];

  return (
    <section id="partners" className="bg-background py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
            Building on a Foundation of Trust
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
           Our platform is strengthened by strategic collaborations with leaders in blockchain security, regulatory compliance, and financial technology. These partnerships ensure a secure, resilient, and compliant ecosystem for your digital asset journey.
          </p>
        </div>
        <div className="mx-auto mt-16">
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {partnerLogos.map(name => (
              <div key={name} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-xl font-semibold text-muted-foreground hover:text-foreground hover:scale-105">
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
