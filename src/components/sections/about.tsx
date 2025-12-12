
export default function About() {
  return (
    <section id="about" className="relative bg-background py-24 md:py-32 overflow-hidden">
      <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-bl from-accent/5 to-transparent rounded-full blur-3xl" />
      <div className="container relative px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-1 lg:gap-16 items-center">
          <div className="space-y-6 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">About CryptoVerse</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/70">
              Democratizing Digital Assets Across Latin America
            </h2>
            <div className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed space-y-6">
               <p className="[text-wrap:balance]">
               Born from a vision to break down financial barriers, CryptoVerse is more than just a trading platform; we are a movement towards a more open and accessible financial future for Latin America. We believe that cryptocurrency is a powerful tool for economic empowerment, and our mission is to provide every individual and business with the resources they need to thrive in the digital economy.
            </p>
            <p className="[text-wrap:balance]">
              In a strategic alliance with Buenbit, we are headquartered in the vibrant tech hub of Argentina and extend our trusted services to the dynamic markets of Peru and Mexico. We offer robust support for a diverse portfolio of digital assets, from established leaders like Bitcoin to cutting-edge stablecoins. Our platform is engineered for simplicity and power, offering a seamless experience for everything from your first crypto purchase to sophisticated investment strategies, secure asset management, and frictionless cross-border payments. We're not just building a platform; we're building a more inclusive financial ecosystem for the entire region.
            </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
