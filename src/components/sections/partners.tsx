
export default function Partners() {
  const partnerLogos = ["BlockFlow", "CriptoSeguro", "Andes Capital", "LatamPay", "Innova Labs"];

  return (
    <section id="partners" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Powering Web3 with Trusted Partners
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We collaborate with leading companies in the finance, security, and technology sectors to bring you a secure, compliant, and robust platform for your digital asset journey.
          </p>
        </div>
        <div className="mx-auto mt-12">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
            {partnerLogos.map(name => (
              <div key={name} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-xl font-semibold text-muted-foreground">
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
